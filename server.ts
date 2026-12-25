import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { PUBLISHED_SERVICES } from './src/config/servicesData.ts';
import { INSIGHTS_ARTICLES } from './src/config/insightsData.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

interface EnquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  organization?: string;
  serviceInterest: string;
  description: string;
  budgetRange?: string;
  consentAccepted: boolean;
  website?: string; // Honeypot field
}

interface StoredEnquiry {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  serviceInterest: string;
  description: string;
  budgetRange: string;
  consentAccepted: boolean;
  submittedAt: string;
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const RATE_LIMIT_MAX_TRACKED_IPS = 5000;
const requestLog = new Map<string, number[]>();

function pruneRateLimiter(now: number): void {
  for (const [ip, timestamps] of requestLog.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) {
      requestLog.delete(ip);
    } else {
      requestLog.set(ip, active);
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (requestLog.size > RATE_LIMIT_MAX_TRACKED_IPS) {
    pruneRateLimiter(now);
  }
  const timestamps = (requestLog.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function generateReferenceId(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `NX-${year}${month}${day}-${random}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEnquiryEmail(record: StoredEnquiry) {
  const subject = stripHeaderBreaks(
    `[${record.referenceId}] New enquiry from ${record.fullName}`
  );
  const replyTo = stripHeaderBreaks(record.email);

  const plainText = [
    'New NEXAARTH Enquiry',
    `Reference: ${record.referenceId}`,
    `Submitted: ${record.submittedAt}`,
    '',
    `Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone || 'Not provided'}`,
    `Organisation: ${record.organization || 'Not provided'}`,
    `Topic: ${record.serviceInterest}`,
    record.budgetRange ? `Budget: ${record.budgetRange}` : '',
    '',
    'Message:',
    record.description,
  ]
    .filter(Boolean)
    .join('\n');

  const budgetRow = record.budgetRange
    ? `<p style="margin: 0 0 8px;"><strong>Budget:</strong> ${escapeHtml(record.budgetRange)}</p>`
    : '';

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1E293B; max-width: 600px; margin: 0 auto; line-height: 1.55;">
      <div style="background: #0B1120; color: #FFFFFF; padding: 20px 24px; border-radius: 10px 10px 0 0;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.12em; color: #22D3EE; text-transform: uppercase;">New Website Enquiry</p>
        <h1 style="margin: 6px 0 0; font-size: 20px;">${escapeHtml(record.referenceId)}</h1>
      </div>
      <div style="border: 1px solid #E2E8F0; border-top: none; padding: 24px; border-radius: 0 0 10px 10px; background: #FFFFFF;">
        <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(record.fullName)}</p>
        <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(record.email)}</p>
        <p style="margin: 0 0 8px;"><strong>Phone:</strong> ${escapeHtml(record.phone || 'Not provided')}</p>
        <p style="margin: 0 0 8px;"><strong>Organisation:</strong> ${escapeHtml(record.organization || 'Not provided')}</p>
        <p style="margin: 0 0 8px;"><strong>Topic:</strong> ${escapeHtml(record.serviceInterest)}</p>
        ${budgetRow}
        <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
        <p style="margin: 0 0 6px;"><strong>Message:</strong></p>
        <p style="margin: 0; white-space: pre-wrap; color: #0B1120;">${escapeHtml(record.description)}</p>
      </div>
    </div>
  `.trim();

  return { subject, replyTo, plainText, html };
}

async function sendEnquiryEmailViaGmailSmtp(record: StoredEnquiry): Promise<boolean> {
  const gmailUser = stripHeaderBreaks(process.env.GMAIL_USER?.trim() || '');
  const appPassword = (process.env.GMAIL_APP_PASSWORD?.trim() || '').replace(/\s+/g, '');
  if (!gmailUser || !appPassword) {
    return false;
  }

  const toEmail = stripHeaderBreaks(process.env.CONTACT_TO_EMAIL?.trim() || gmailUser);
  const { subject, replyTo, plainText, html } = buildEnquiryEmail(record);

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: gmailUser,
      pass: appPassword,
    },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  await transporter.sendMail({
    from: `NEXAARTH Website <${gmailUser}>`,
    to: toEmail,
    replyTo,
    subject,
    text: plainText,
    html,
  });

  return true;
}

async function sendEnquiryEmailViaResend(record: StoredEnquiry): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return false;
  }

  const toEmail = stripHeaderBreaks(process.env.CONTACT_TO_EMAIL?.trim() || 'nexaarth@gmail.com');
  const fromEmail = stripHeaderBreaks(
    process.env.CONTACT_FROM_EMAIL?.trim() || 'NEXAARTH Website <onboarding@resend.dev>'
  );
  const { subject, replyTo, plainText, html } = buildEnquiryEmail(record);

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: replyTo,
      subject,
      text: plainText,
      html,
    }),
  });

  if (!response.ok) {
    throw new Error(`RESEND_HTTP_${response.status}`);
  }

  return true;
}

async function sendEnquiryEmail(record: StoredEnquiry): Promise<boolean> {
  if (process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim()) {
    return sendEnquiryEmailViaGmailSmtp(record);
  }
  if (process.env.RESEND_API_KEY?.trim()) {
    return sendEnquiryEmailViaResend(record);
  }
  return false;
}

// Serialize concurrent writes and use atomic temp-file rename to prevent JSON corruption
let enquiryWriteChain: Promise<void> = Promise.resolve();

async function appendEnquiry(entry: StoredEnquiry): Promise<void> {
  const writeOperation = async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(ENQUIRIES_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
    existing.unshift(entry);
    const tempFile = `${ENQUIRIES_FILE}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    try {
      await fs.writeFile(tempFile, JSON.stringify(existing, null, 2), 'utf-8');
      await fs.rename(tempFile, ENQUIRIES_FILE);
    } catch (error) {
      await fs.unlink(tempFile).catch(() => undefined);
      throw error;
    }
  };

  const next = enquiryWriteChain.then(writeOperation, writeOperation);
  enquiryWriteChain = next.catch(() => undefined);
  return next;
}

const SITEMAP_PATHS = [
  '/',
  '/about',
  '/services',
  ...PUBLISHED_SERVICES.map((service) => `/services/${service.slug}`),
  '/products',
  '/approach',
  '/insights',
  ...INSIGHTS_ARTICLES.map((article) => `/insights/${article.slug}`),
  '/contact',
  '/privacy',
  '/terms',
];

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });
  app.use(express.json({ limit: '100kb' }));
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
      res.status(400).json({
        success: false,
        error: 'Invalid request format. Please try sending your message again.',
      });
      return;
    }
    next(err);
  });

  // Health check
  app.get('/api/health', (_req: Request, res: Response) => {
    const gmailReady = Boolean(
      process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim()
    );
    const resendReady = Boolean(process.env.RESEND_API_KEY?.trim());
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      status: 'ok',
      service: 'nexaarth-web',
      emailConfigured: gmailReady || resendReady,
      emailProvider: gmailReady ? 'gmail-smtp' : resendReady ? 'resend' : 'none',
    });
  });

  // Real contact enquiry endpoint with validation, honeypot, and persistent JSON store
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp =
      (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
      req.socket.remoteAddress ||
      'unknown';

    if (isRateLimited(clientIp)) {
      res.status(429).json({
        success: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body || {}) as Partial<EnquiryPayload>;

    // Silent honeypot rejection for automated spam bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({
        success: true,
        referenceId: generateReferenceId(),
        submittedAt: new Date().toISOString(),
      });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 30);
    const organization = sanitizeText(body.organization, 140);
    const serviceInterest = sanitizeText(body.serviceInterest, 160);
    const description = sanitizeMultiline(body.description, 3000);
    const budgetRange = sanitizeText(body.budgetRange, 80);
    const consentAccepted = body.consentAccepted === true;

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }

    if (phone.length > 0 && !/^[+\d\s()\-]{7,25}$/.test(phone)) {
      fieldErrors.phone = 'Please enter a valid phone number or leave this field blank.';
    }

    if (!serviceInterest) {
      fieldErrors.serviceInterest = 'Please select the service or topic you are interested in.';
    }

    if (description.length < 15) {
      fieldErrors.description =
        'Please share a brief overview of your project or challenge (at least 15 characters).';
    }

    if (!consentAccepted) {
      fieldErrors.consentAccepted =
        'Please confirm your consent so we can review and respond to your enquiry.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        success: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const record: StoredEnquiry = {
      referenceId: generateReferenceId(),
      fullName,
      email,
      phone,
      organization,
      serviceInterest,
      description,
      budgetRange,
      consentAccepted,
      submittedAt: new Date().toISOString(),
    };

    try {
      await appendEnquiry(record);
      let emailSent = false;
      try {
        emailSent = await sendEnquiryEmail(record);
      } catch (emailErr) {
        const errTag =
          emailErr && typeof emailErr === 'object' && 'code' in emailErr && typeof emailErr.code === 'string'
            ? emailErr.code
            : emailErr instanceof Error
              ? emailErr.message
              : 'UNKNOWN';
        console.error('Enquiry email notification failed:', errTag.slice(0, 64));
      }
      res.status(201).json({
        success: true,
        referenceId: record.referenceId,
        submittedAt: record.submittedAt,
        emailSent,
        summary: {
          fullName: record.fullName,
          serviceInterest: record.serviceInterest,
        },
      });
    } catch (err) {
      console.error('Failed to store enquiry:', err);
      res.status(500).json({
        success: false,
        error: 'We could not save your enquiry right now. Please try again in a moment.',
      });
    }
  });

  // Return clean JSON 404 for unknown API endpoints
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      error: 'API endpoint not found.',
    });
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${baseUrl}/sitemap.xml\n`
    );
  });

  // Dynamic sitemap.xml
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/$/, '') ||
      `${req.protocol}://${req.get('host')}`;
    const safeBaseUrl = escapeXml(baseUrl);
    const lastmod = new Date().toISOString().split('T')[0];
    const urls = SITEMAP_PATHS.map(
      (route) =>
        `  <url>\n    <loc>${safeBaseUrl}${escapeXml(route)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
    ).join('\n');

    res
      .type('application/xml')
      .send(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
      );
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((req: Request, res: Response, next) => {
      if (req.method === 'GET' && !req.path.startsWith('/api/')) {
        res.sendFile(path.join(distPath, 'index.html'));
        return;
      }
      next();
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NEXAARTH server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
