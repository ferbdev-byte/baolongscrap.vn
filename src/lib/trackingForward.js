import { randomUUID } from 'node:crypto';

/**
 * A copy of each contact request goes to the tracking system, which is becoming this site's admin.
 * Off unless TRACKING_API_URL and TRACKING_SITE_KEY are both set. It never throws and never blocks for long:
 * the visitor's request must not depend on it, and the existing save + Telegram path stays exactly as it was.
 */
const digits = value => String(value || '').replace(/[\s.\-()]/g, '');
const line = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** The body tracking expects (its API is strict: no unknown fields), or null when it could not accept the request anyway. */
export function trackingBody({ name, email, phone, service, message, ip, source }) {
  const cleanPhone = /^\+?\d{9,14}$/.test(digits(phone)) ? digits(phone) : '';
  const cleanEmail = line(email, 400).toLowerCase();
  const emailOk = cleanEmail.length > 0 && cleanEmail.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  const cleanName = line(name, 120);
  // tracking needs a name and a way to reach the visitor (a phone or an e-mail)
  if (!cleanName || (!cleanPhone && !emailOk)) return null;

  const body = {
    id: randomUUID(),
    name: cleanName,
    message: String(message ?? '').trim().slice(0, 1000),
    consent: true,
    source: source === 'ZALO' ? 'ZALO' : 'FORM',
  };
  if (cleanPhone) body.phone = cleanPhone;
  if (emailOk) body.email = cleanEmail;
  const cleanService = line(service, 80);
  if (cleanService) body.service = cleanService;
  // x-forwarded-for may list several addresses: the first is the visitor's; tracking keeps only a keyed hash of it
  const clientIp = String(ip || '').split(',')[0].trim().slice(0, 64);
  if (clientIp && clientIp !== 'unknown') body.clientIp = clientIp;
  return body;
}

/**
 * Keeps a serverless function running until `promise` settles, after the response has gone out. Tracking runs on a free server
 * that sleeps when idle and takes up to a minute to wake: this lets the copy finish without making the visitor wait.
 * It does nothing outside Vercel, where the promise just runs on its own.
 */
export function afterResponse(promise) {
  try {
    const context = globalThis[Symbol.for('@vercel/request-context')]?.get?.();
    context?.waitUntil?.(promise);
  } catch {
    // no request context here: nothing to keep alive
  }
}

export async function forwardToTracking(
  fields,
  { env = process.env, fetchImpl = globalThis.fetch, timeoutMs = 4000 } = {}
) {
  const base = env.TRACKING_API_URL;
  const key = env.TRACKING_SITE_KEY;
  if (!base || !key) return { sent: false, reason: 'disabled' };
  const body = trackingBody(fields);
  if (!body) return { sent: false, reason: 'unusable' };
  try {
    const response = await fetchImpl(`${String(base).replace(/\/+$/, '')}/api/v1/public/site/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Site-Key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    return { sent: response.ok, status: response.status };
  } catch (error) {
    // the error name only: never the request, the key or what the visitor wrote
    console.error('Tracking forward failed:', error && error.name ? error.name : 'error');
    return { sent: false, reason: 'error' };
  }
}
