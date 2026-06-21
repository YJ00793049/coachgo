import * as dotenv from 'dotenv';
dotenv.config();

import { onRequest } from 'firebase-functions/v2/https';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import * as logger from 'firebase-functions/logger';
import * as admin from 'firebase-admin';
import { Resend } from 'resend';

// Firebase Admin — initialized once for Firestore access in the cleanup jobs.
if (!admin.apps.length) admin.initializeApp();

// Note: the Resend client is created lazily inside each handler (not at module
// load) so RESEND_API_KEY from functions/.env is available when it's used.

// Verified sending domain in Resend.
const FROM = 'CoachGo <notifications@coachgonline.com>';
const SUPPORT = 'coachgonline@gmail.com';
const SITE = 'https://coachgonline.com';

// ─── Rate limiting (in-memory, per-IP, fixed 1-minute window) ────────────────
// Best-effort throttle. Functions instances are ephemeral, so this caps abuse
// from a single client/instance without needing external state.
const RATE_WINDOW_MS = 60_000;
const EMAIL_RATE_MAX = 10;   // email endpoints: 10 req/IP/min
const GEMINI_RATE_MAX = 20;  // geminiChat: 20 req/IP/min
const rateBuckets = new Map<string, number[]>();

function clientIp(req: any): string {
  const xff = String(req.headers?.['x-forwarded-for'] || '');
  return xff.split(',')[0].trim() || req.ip || req.socket?.remoteAddress || 'unknown';
}

/** Returns true when the caller has exceeded `max` requests in the window. */
function isRateLimited(req: any, max: number): boolean {
  const ip = clientIp(req);
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= max) { rateBuckets.set(ip, recent); return true; }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

// ─── Input validation / sanitization ─────────────────────────────────────────
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE = 5000;
const MAX_SHORT = 200;

function isEmail(s: any): boolean {
  return typeof s === 'string' && EMAIL_RE.test(s.trim());
}

/** Trim, strip HTML tags, and clamp to a max length. */
function clean(s: any, max: number): string {
  return String(s ?? '').replace(/<[^>]*>/g, '').trim().slice(0, max);
}

// ─── Warm "Editorial Calm" email theme (email-client-safe, inline styles) ────
const C = {
  paper: '#F0EBE2',
  card: '#FBFAF6',
  ink: '#1B1813',
  inkSoft: '#6E665A',
  inkFaint: '#9C9485',
  line: '#E7E1D6',
  black: '#16130E',
  venmo: '#008CFF',
  serif: "Georgia, 'Times New Roman', serif",
  sans: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
};

function esc(s: any): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:9px 0;color:${C.inkSoft};font-size:13px;font-family:${C.sans};vertical-align:top;">${esc(label)}</td>
    <td style="padding:9px 0;color:${C.ink};font-size:14px;font-family:${C.sans};font-weight:600;text-align:right;vertical-align:top;">${esc(value)}</td>
  </tr>`;
}

function detailTable(rows: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border:1px solid ${C.line};border-radius:16px;margin:0 0 24px;">
    <tr><td style="padding:8px 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">${rows}</table>
    </td></tr>
  </table>`;
}

function button(href: string, label: string, variant: 'solid' | 'outline' = 'solid'): string {
  const inner = variant === 'solid'
    ? `background:${C.black};color:#F6F4EF;border:1px solid ${C.black};`
    : `background:${C.card};color:${C.ink};border:1px solid ${C.ink};`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 12px;">
    <tr><td align="center" style="border-radius:999px;">
      <a href="${href}" target="_blank"
        style="display:block;padding:16px 28px;border-radius:999px;text-decoration:none;font-family:${C.sans};font-size:16px;font-weight:600;text-align:center;${inner}">
        ${esc(label)}
      </a>
    </td></tr>
  </table>`;
}

interface LayoutOpts {
  heading: string;
  intro?: string;
  body?: string;
  buttonsHtml?: string;
  footerNote?: string;
}

function layout(o: LayoutOpts): string {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:${C.paper};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.paper};">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
        <tr><td style="padding:0 4px 20px;">
          <span style="font-family:${C.serif};font-size:26px;color:${C.ink};letter-spacing:-0.01em;">CoachGo</span>
        </td></tr>
        <tr><td style="background:${C.card};border:1px solid ${C.line};border-radius:24px;padding:36px 32px;">
          <h1 style="margin:0 0 16px;font-family:${C.serif};font-weight:400;font-size:30px;line-height:1.1;color:${C.ink};letter-spacing:-0.015em;">${o.heading}</h1>
          ${o.intro ? `<p style="margin:0 0 24px;font-family:${C.sans};font-size:16px;line-height:1.6;color:${C.inkSoft};">${o.intro}</p>` : ''}
          ${o.body || ''}
          ${o.buttonsHtml || ''}
          ${o.footerNote ? `<p style="margin:20px 0 0;font-family:${C.sans};font-size:13px;line-height:1.6;color:${C.inkFaint};">${o.footerNote}</p>` : ''}
        </td></tr>
        <tr><td style="padding:24px 4px 0;font-family:${C.sans};font-size:12px;color:${C.inkFaint};">
          CoachGo · San Diego baseball coaching · <a href="${SITE}" style="color:${C.inkFaint};">coachgonline.com</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

// ─── Per-type renderers ──────────────────────────────────────────────────────
type Rendered = { subject: string; html: string };
const RENDERERS: Record<string, (d: any) => Rendered> = {
  // A player wants to connect with a coach → email to the COACH.
  connect_request_coach: (d) => ({
    subject: `${d.playerName} wants to connect with you on CoachGo`,
    html: layout({
      heading: 'New connection request',
      intro: `Hi ${esc(d.coachName || 'Coach')}, <strong style="color:${C.ink}">${esc(d.playerName)}</strong> wants to connect with you on CoachGo.`,
      body:
        (d.playerNote
          ? `<p style="margin:0 0 20px;font-family:${C.sans};font-size:15px;line-height:1.6;color:${C.inkSoft};font-style:italic;">“${esc(d.playerNote)}”</p>`
          : '') +
        detailTable(
          row('Player', d.playerName) +
          (d.playerPhone ? row('Phone', d.playerPhone) : '') +
          (d.playerEmail ? row('Email', d.playerEmail) : '')
        ) +
        `<p style="margin:0 0 24px;font-family:${C.sans};font-size:15px;line-height:1.6;color:${C.inkSoft};">Reach out to them directly to discuss training plans.</p>`,
      buttonsHtml: button(`${SITE}/dashboard`, 'View their profile', 'solid'),
      footerNote: 'You can also accept the request in your dashboard to open in-app messaging with this player.',
    }),
  }),

  // Confirmation back to the PLAYER that their request was sent.
  connect_request_player: (d) => ({
    subject: `Your connection request was sent to ${d.coachName}`,
    html: layout({
      heading: 'Request sent',
      intro: `Hi ${esc(d.playerName || 'there')}, your request is on its way to <strong style="color:${C.ink}">${esc(d.coachName)}</strong>.`,
      body: `<p style="margin:0 0 24px;font-family:${C.sans};font-size:15px;line-height:1.6;color:${C.inkSoft};">They'll be in touch soon to talk through how they can help you train.</p>`,
      buttonsHtml: button(`${SITE}/dashboard`, 'View my dashboard', 'solid'),
    }),
  }),
};

// ─── POST /api/send-email — transactional notifications ──────────────────────
// Body: { type, to, data } (server-rendered template) OR { to, subject, html } (legacy).
export const sendEmail = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ success: false, error: 'Method not allowed' }); return; }
  if (isRateLimited(req, EMAIL_RATE_MAX)) {
    res.status(429).json({ success: false, error: 'Too many requests. Please slow down and try again in a minute.' });
    return;
  }

  const body = req.body || {};
  const to = body.to;
  if (!to) { res.status(400).json({ success: false, error: 'Missing "to"' }); return; }
  if (!isEmail(to)) { res.status(400).json({ success: false, error: 'Invalid recipient email' }); return; }

  let subject: string;
  let html: string;

  if (body.subject && body.html) {
    subject = clean(body.subject, MAX_SHORT);
    html = String(body.html);
  } else {
    const renderer = RENDERERS[body.type];
    if (!renderer) { res.status(400).json({ success: false, error: `Unknown email type: ${body.type}` }); return; }
    ({ subject, html } = renderer(body.data || {}));
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY || '');
    const { data, error } = await resend.emails.send({ from: FROM, to, subject, html });
    if (error) { logger.error('Resend error', error); res.status(502).json({ success: false, error }); return; }
    res.json({ success: true, id: data?.id });
  } catch (err) {
    logger.error('sendEmail failed', err);
    res.status(500).json({ success: false, error: 'Email send failed' });
  }
});

// ─── POST /api/contact — contact form ────────────────────────────────────────
export const contact = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ success: false, error: 'Method not allowed' }); return; }
  if (isRateLimited(req, EMAIL_RATE_MAX)) {
    res.status(429).json({ success: false, error: 'Too many requests. Please slow down and try again in a minute.' });
    return;
  }

  const raw = req.body || {};
  const name = clean(raw.name, MAX_SHORT);
  const email = clean(raw.email, MAX_SHORT);
  const subject = clean(raw.subject, MAX_SHORT);
  const message = clean(raw.message, MAX_MESSAGE);
  if (!name || !email || !subject || !message) {
    res.status(400).json({ success: false, error: 'Missing fields' });
    return;
  }
  if (!isEmail(email)) {
    res.status(400).json({ success: false, error: 'Invalid email address' });
    return;
  }

  const html = layout({
    heading: 'New contact message',
    intro: `From <strong style="color:${C.ink}">${esc(name)}</strong> via the CoachGo website.`,
    body:
      detailTable(row('Name', name) + row('Email', email) + row('Subject', subject)) +
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;background:${C.paper};border:1px solid ${C.line};border-radius:16px;margin:0 0 8px;">
        <tr><td style="padding:18px 20px;font-family:${C.sans};">
          <p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;color:${C.inkFaint};">Message</p>
          <p style="margin:0;font-size:15px;line-height:1.6;color:${C.ink};white-space:pre-wrap;">${esc(message)}</p>
        </td></tr>
      </table>`,
    footerNote: `Reply directly to this email to respond to ${esc(name)}.`,
  });

  try {
    const resend = new Resend(process.env.RESEND_API_KEY || '');
    const { error } = await resend.emails.send({
      from: 'CoachGo Contact <notifications@coachgonline.com>',
      to: SUPPORT,
      replyTo: email,
      subject: `[CoachGo Contact] ${subject} — ${name}`,
      html,
    });
    if (error) { logger.error('contact resend error', error); res.status(502).json({ success: false, error }); return; }
    res.json({ success: true });
  } catch (err) {
    logger.error('contact failed', err);
    res.status(500).json({ success: false, error: 'Failed to send email' });
  }
});

// ─── POST /api/geminiChat — server-side Gemini proxy ─────────────────────────
// Keeps GEMINI_API_KEY off the client. Body: { message, history?, system?, json? }
//  - message: the user's prompt (required, ≤5000 chars)
//  - history: prior turns [{ role: 'user'|'model', text }] (optional)
//  - system:  optional system instruction (the support chat passes its persona)
//  - json:    when true, asks Gemini for an application/json response
const GEMINI_MODEL = 'gemini-2.0-flash';

interface ChatTurn { role?: string; text?: string }

export const geminiChat = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  if (isRateLimited(req, GEMINI_RATE_MAX)) {
    res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
    return;
  }

  const body = req.body || {};
  const message = clean(body.message, MAX_MESSAGE);
  if (!message) { res.status(400).json({ error: 'Missing "message"' }); return; }

  const apiKey = process.env.GEMINI_API_KEY || '';
  if (!apiKey) { logger.error('geminiChat: GEMINI_API_KEY not configured'); res.status(500).json({ error: 'AI is not configured' }); return; }

  // Normalize history into Gemini "contents".
  const history: ChatTurn[] = Array.isArray(body.history) ? body.history.slice(-20) : [];
  const contents = history
    .filter((t) => t && typeof t.text === 'string' && t.text.trim())
    .map((t) => ({
      role: t.role === 'model' ? 'model' : 'user',
      parts: [{ text: clean(t.text, MAX_MESSAGE) }],
    }));
  contents.push({ role: 'user', parts: [{ text: message }] });

  const payload: Record<string, any> = { contents };
  const system = typeof body.system === 'string' ? body.system.slice(0, 8000) : '';
  if (system) payload.systemInstruction = { parts: [{ text: system }] };
  if (body.json === true) payload.generationConfig = { responseMimeType: 'application/json' };

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      logger.error('geminiChat upstream error', r.status, detail);
      res.status(502).json({ error: 'AI request failed' });
      return;
    }
    const data: any = await r.json();
    const text = (data?.candidates?.[0]?.content?.parts || [])
      .map((p: any) => p?.text || '')
      .join('')
      .trim();
    res.json({ text });
  } catch (err) {
    logger.error('geminiChat failed', err);
    res.status(500).json({ error: 'AI request failed' });
  }
});

// ─── POST /api/groqChat — server-side Groq proxy ─────────────────────────────
// Keeps GROQ_API_KEY off the client. Body: { message, history?, system?, json? }
//  - message: the user's prompt (required, ≤5000 chars)
//  - history: prior turns [{ role: 'user'|'model'|'assistant', text }] (optional)
//  - system:  optional system instruction (the support chat passes its persona)
//  - json:    when true, requests a JSON object response
// Returns { message } on success, { error } on failure.
const GROQ_MODEL = 'llama-3.3-70b-versatile';
const GROQ_SYSTEM_DEFAULT = 'You are a helpful baseball coaching assistant';

export const groqChat = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  if (isRateLimited(req, GEMINI_RATE_MAX)) {
    res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
    return;
  }

  const body = req.body || {};
  const message = clean(body.message, MAX_MESSAGE);
  if (!message) { res.status(400).json({ error: 'Missing "message"' }); return; }

  const apiKey = process.env.GROQ_API_KEY || '';
  if (!apiKey) { logger.error('groqChat: GROQ_API_KEY not configured'); res.status(500).json({ error: 'AI is not configured' }); return; }

  // Build OpenAI-style chat messages: system, prior turns, then the new prompt.
  const system = typeof body.system === 'string' && body.system ? body.system.slice(0, 8000) : GROQ_SYSTEM_DEFAULT;
  const history: ChatTurn[] = Array.isArray(body.history) ? body.history.slice(-20) : [];
  const messages: { role: string; content: string }[] = [{ role: 'system', content: system }];
  for (const t of history) {
    if (!t || typeof t.text !== 'string' || !t.text.trim()) continue;
    messages.push({ role: t.role === 'model' || t.role === 'assistant' ? 'assistant' : 'user', content: clean(t.text, MAX_MESSAGE) });
  }
  messages.push({ role: 'user', content: message });

  const payload: Record<string, any> = {
    model: GROQ_MODEL,
    messages,
    temperature: 0.7,
    max_tokens: 1000,
  };
  if (body.json === true) payload.response_format = { type: 'json_object' };

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      logger.error('groqChat upstream error', r.status, detail);
      res.status(502).json({ error: 'AI request failed' });
      return;
    }
    const data: any = await r.json();
    const messageOut = (data?.choices?.[0]?.message?.content || '').trim();
    res.json({ message: messageOut });
  } catch (err) {
    logger.error('groqChat failed', err);
    res.status(500).json({ error: 'AI request failed' });
  }
});

// ─── Scheduled data-retention cleanup ────────────────────────────────────────
// Enforces the Privacy Policy retention commitments:
//   • messages    — deleted after 90 days
//   • error_logs  — deleted after 30 days
//   • cleanup_logs — its own audit trail, also kept 90 days
//
// SAFETY: defaults to DRY RUN (logs what *would* be deleted, deletes nothing).
// To enable real deletion, set the functions env var CLEANUP_DRY_RUN=false.
const CLEANUP_DRY_RUN = process.env.CLEANUP_DRY_RUN !== 'false';
const CLEANUP_ADMIN_UID = 'EgFXaheIIDPYcX3Mx2blDtSqHe02';
const RETENTION_MESSAGES_DAYS = 90;
const RETENTION_ERROR_LOGS_DAYS = 30;
const RETENTION_CLEANUP_LOGS_DAYS = 90;
const DAY_MS = 24 * 60 * 60 * 1000;
const BATCH_LIMIT = 500; // Firestore hard cap on writes per batch.

/** Delete document refs in chunks of ≤500, logging batch progress. */
async function deleteInBatches(
  refs: FirebaseFirestore.DocumentReference[],
  label: string,
): Promise<number> {
  const db = admin.firestore();
  let done = 0;
  for (let i = 0; i < refs.length; i += BATCH_LIMIT) {
    const slice = refs.slice(i, i + BATCH_LIMIT);
    const batch = db.batch();
    slice.forEach((r) => batch.delete(r));
    await batch.commit();
    done += slice.length;
    logger.info(`[cleanup] ${label}: deleted ${done}/${refs.length}`);
  }
  return done;
}

interface CleanupResult {
  date: string;
  messagesDeleted: number;
  errorLogsDeleted: number;
  cleanupLogsDeleted: number;
  dryRun: boolean;
  status: 'success' | 'error';
  error?: string;
}

/**
 * Core retention sweep, shared by the scheduled job and the manual trigger.
 * Never throws — partial failures are captured and recorded to cleanup_logs.
 */
async function runCleanupCore(dryRun: boolean): Promise<CleanupResult> {
  const db = admin.firestore();
  const now = Date.now();
  const date = new Date(now).toISOString().slice(0, 10);
  const cutoff = (days: number) => admin.firestore.Timestamp.fromMillis(now - days * DAY_MS);

  let messagesDeleted = 0;
  let errorLogsDeleted = 0;
  let cleanupLogsDeleted = 0;
  let status: 'success' | 'error' = 'success';
  let errorMessage = '';

  try {
    // 1) Old messages (subcollection across all conversations). Docs missing
    //    `created_at` simply won't match the filter, so they're left untouched.
    const msgSnap = await db.collectionGroup('messages')
      .where('created_at', '<', cutoff(RETENTION_MESSAGES_DAYS)).get();
    messagesDeleted = msgSnap.size;
    if (dryRun) {
      logger.info(`[DRY RUN] Would delete ${messagesDeleted} messages older than ${RETENTION_MESSAGES_DAYS} days`);
    } else if (messagesDeleted > 0) {
      await deleteInBatches(msgSnap.docs.map((d) => d.ref), 'messages');
      logger.info(`Deleted ${messagesDeleted} messages older than ${RETENTION_MESSAGES_DAYS} days`);
    }

    // 2) Old error logs.
    const errSnap = await db.collection('error_logs')
      .where('timestamp', '<', cutoff(RETENTION_ERROR_LOGS_DAYS)).get();
    errorLogsDeleted = errSnap.size;
    if (dryRun) {
      logger.info(`[DRY RUN] Would delete ${errorLogsDeleted} error logs older than ${RETENTION_ERROR_LOGS_DAYS} days`);
    } else if (errorLogsDeleted > 0) {
      await deleteInBatches(errSnap.docs.map((d) => d.ref), 'error_logs');
      logger.info(`Deleted ${errorLogsDeleted} error logs older than ${RETENTION_ERROR_LOGS_DAYS} days`);
    }

    // 3) Old cleanup audit logs (keep this trail bounded too).
    const clSnap = await db.collection('cleanup_logs')
      .where('timestamp', '<', cutoff(RETENTION_CLEANUP_LOGS_DAYS)).get();
    cleanupLogsDeleted = clSnap.size;
    if (dryRun) {
      logger.info(`[DRY RUN] Would delete ${cleanupLogsDeleted} cleanup logs older than ${RETENTION_CLEANUP_LOGS_DAYS} days`);
    } else if (cleanupLogsDeleted > 0) {
      await deleteInBatches(clSnap.docs.map((d) => d.ref), 'cleanup_logs');
      logger.info(`Deleted ${cleanupLogsDeleted} cleanup logs older than ${RETENTION_CLEANUP_LOGS_DAYS} days`);
    }
  } catch (err) {
    status = 'error';
    errorMessage = err instanceof Error ? err.message : String(err);
    logger.error('[cleanup] failed (silent alert — not thrown)', err);
  }

  // Always write a summary entry (even on error) for monitoring.
  try {
    await db.collection('cleanup_logs').doc(date).set({
      date,
      messagesDeleted,
      errorLogsDeleted,
      cleanupLogsDeleted,
      dryRun,
      status,
      ...(errorMessage ? { error: errorMessage } : {}),
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
  } catch (e) {
    logger.error('[cleanup] failed to write cleanup_logs summary', e);
  }

  return { date, messagesDeleted, errorLogsDeleted, cleanupLogsDeleted, dryRun, status, ...(errorMessage ? { error: errorMessage } : {}) };
}

// Scheduled: runs daily at 2:00 AM Pacific (Yuvi's timezone).
export const dailyCleanup = onSchedule(
  { schedule: '0 2 * * *', timeZone: 'America/Los_Angeles' },
  async () => {
    const result = await runCleanupCore(CLEANUP_DRY_RUN);
    logger.info('[dailyCleanup] complete', result);
  },
);

// ─── POST /api/runCleanup — manual admin-only trigger (for testing) ──────────
// Verifies a Firebase ID token in `Authorization: Bearer <token>` and requires
// the canonical admin UID. Body may pass { dryRun: boolean } to override.
export const runCleanup = onRequest({ cors: true }, async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ success: false, error: 'Method not allowed' }); return; }

  const authHeader = String(req.headers.authorization || '');
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) { res.status(401).json({ success: false, error: 'Missing auth token' }); return; }

  let uid = '';
  try {
    const decoded = await admin.auth().verifyIdToken(token);
    uid = decoded.uid;
  } catch {
    res.status(401).json({ success: false, error: 'Invalid auth token' });
    return;
  }
  if (uid !== CLEANUP_ADMIN_UID) { res.status(403).json({ success: false, error: 'Forbidden' }); return; }

  const dryRun = typeof req.body?.dryRun === 'boolean' ? req.body.dryRun : CLEANUP_DRY_RUN;
  try {
    const result = await runCleanupCore(dryRun);
    res.json({ success: true, ...result });
  } catch (err) {
    logger.error('runCleanup failed', err);
    res.status(500).json({ success: false, error: 'Cleanup failed' });
  }
});
