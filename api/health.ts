import type { IncomingMessage, ServerResponse } from 'node:http';

type ServerlessResponse = ServerResponse & {
  status?: (code: number) => ServerlessResponse;
  json?: (body: unknown) => void;
};

function sendJson(res: ServerlessResponse, statusCode: number, payload: unknown): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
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

export default function handler(req: IncomingMessage, res: ServerlessResponse): void {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendJson(res, 405, { status: 'error', error: 'Method not allowed.' });
    return;
  }

  const gmailReady = Boolean(
    process.env.GMAIL_USER?.trim() && process.env.GMAIL_APP_PASSWORD?.trim()
  );
  const resendReady = Boolean(process.env.RESEND_API_KEY?.trim());
  const emailProvider = gmailReady ? 'gmail-smtp' : resendReady ? 'resend' : 'none';

  sendJson(res, 200, {
    status: 'ok',
    service: 'nexaarth-web',
    emailConfigured: gmailReady || resendReady,
    emailProvider,
  });
}
