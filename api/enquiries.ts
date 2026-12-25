import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

type ServerlessRequest = IncomingMessage & {
  body?: unknown;
};

type ServerlessResponse = ServerResponse & {
  status?: (code: number) => ServerlessResponse;
  json?: (body: unknown) => void;
};

interface EnquiryPayload {
  fullName?: unknown;
  email?: unknown;
  phone?: unknown;
  organization?: unknown;
  serviceInterest?: unknown;
  description?: unknown;
  budgetRange?: unknown;
  consentAccepted?: unknown;
  website?: unknown;
}

interface CleanEnquiry {
  referenceId: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  serviceInterest: string;
  description: string;
  budgetRange: string;
  submittedAt: string;
}

const MAX_BODY_BYTES = 100 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const RATE_LIMIT_MAX_TRACKED_IPS = 2000;
const requestLog = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()\-]{7,25}$/;

function sendJson(res: ServerlessResponse, statusCode: number, payload: unknown): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const statusRes = res.status(statusCode);
    if (typeof statusRes.json === 'function') {
      statusRes.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function pruneRateLimiter(now: number): void {
  for (const [ip, timestamps] of requestLog.entries()) {
    const active = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (active.length === 0) requestLog.delete(ip);
    else requestLog.set(ip, active);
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

function generateReferenceId(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `NX-${year}${month}${day}-${random}`;
}

async function readJsonBody(
  req: ServerlessRequest
): Promise<{ ok: true; data: EnquiryPayload } | { ok: false; status: number; error: string }> {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return { ok: true, data: req.body as EnquiryPayload };
  }

  let raw = '';
  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      return { ok: false, status: 413, error: 'Request payload is too large.' };
    }
    raw = req.body;
  } else if (Buffer.isBuffer(req.body)) {
    if (req.body.byteLength > MAX_BODY_BYTES) {
      return { ok: false, status: 413, error: 'Request payload is too large.' };
    }
    raw = req.body.toString('utf8');
  } else {
    let totalBytes = 0;
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.byteLength;
      if (totalBytes > MAX_BODY_BYTES) {
        return { ok: false, status: 413, error: 'Request payload is too large.' };
      }
      chunks.push(buf);
    }
    raw = Buffer.concat(chunks).toString('utf8');
  }

  if (!raw.trim()) {
    return { ok: false, status: 400, error: 'Please fill in the contact form and try again.' };
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 400, error: 'Invalid request format.' };
    }
    return { ok: true, data: parsed as EnquiryPayload };
  } catch {
    return {
      ok: false,
      status: 400,
      error: 'Invalid request format. Please try sending your message again.',
    };
  }
}

function buildEnquiryEmail(record: CleanEnquiry) {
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

async function sendViaGmailSmtp(record: CleanEnquiry): Promise<void> {
  const gmailUser = stripHeaderBreaks(process.env.GMAIL_USER?.trim() || '');
  const rawAppPassword = process.env.GMAIL_APP_PASSWORD?.trim() || '';
  const appPassword = rawAppPassword.replace(/\s+/g, '');
  if (!gmailUser || !appPassword) {
    throw new Error('GMAIL_NOT_CONFIGURED');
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
}

async function sendViaResend(record: CleanEnquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('RESEND_NOT_CONFIGURED');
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
}

async function deliverEnquiryEmail(record: CleanEnquiry): Promise<void> {
  const gmailConfigured = Boolean(
    process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim()
  );
  if (gmailConfigured) {
    await sendViaGmailSmtp(record);
    return;
  }

  if (process.env.RESEND_API_KEY?.trim()) {
    await sendViaResend(record);
    return;
  }

  throw new Error('EMAIL_NOT_CONFIGURED');
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, {
      success: false,
      error: 'Method not allowed. Please submit the contact form using POST.',
    });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    sendJson(res, 429, {
      success: false,
      error: 'Too many enquiries submitted recently. Please wait a few minutes and try again.',
    });
    return;
  }

  const parsed = await readJsonBody(req);
  if (!parsed.ok) {
    sendJson(res, parsed.status, {
      success: false,
      error: parsed.error,
    });
    return;
  }

  const body = parsed.data;

  // Silent honeypot rejection for automated spam bots
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    sendJson(res, 200, {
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
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }
  if (phone.length > 0 && !PHONE_REGEX.test(phone)) {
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
    sendJson(res, 400, {
      success: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  const record: CleanEnquiry = {
    referenceId: generateReferenceId(),
    fullName,
    email,
    phone,
    organization,
    serviceInterest,
    description,
    budgetRange,
    submittedAt: new Date().toISOString(),
  };

  try {
    await deliverEnquiryEmail(record);
    sendJson(res, 201, {
      success: true,
      referenceId: record.referenceId,
      submittedAt: record.submittedAt,
      summary: {
        fullName: record.fullName,
        serviceInterest: record.serviceInterest,
      },
    });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'UNKNOWN';
    if (code === 'EMAIL_NOT_CONFIGURED' || code === 'GMAIL_NOT_CONFIGURED' || code === 'RESEND_NOT_CONFIGURED') {
      sendJson(res, 503, {
        success: false,
        error:
          'Online email delivery is not configured yet. Please email nexaarth@gmail.com or call +91 74403 23972 directly.',
      });
      return;
    }
    const errTag =
      err && typeof err === 'object' && 'code' in err && typeof err.code === 'string'
        ? err.code
        : code;
    console.error('Enquiry delivery failed:', errTag.slice(0, 64));
    sendJson(res, 502, {
      success: false,
      error:
        'We could not deliver your message right now. Please try again in a moment, or email nexaarth@gmail.com directly.',
    });
  }
}
