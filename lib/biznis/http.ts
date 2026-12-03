import crypto from 'crypto';
import { NextResponse } from 'next/server';

/**
 * Shared helpers for the public tools (/mk/test-biznis, /mk/procenka-biznis), ported from the
 * nexa.v1 Express routes. No database: usage tracking (started / completed / clicks) is dropped,
 * the anonymous `sid` is still issued so the browser code stays identical.
 */

export const DAY = 24 * 60 * 60 * 1000;
export const HOUR = 60 * 60 * 1000;
export const envInt = (k: string, d: number) => Number.parseInt(process.env[k] || '', 10) || d;

export const ok = (data?: unknown) => NextResponse.json(data === undefined ? { success: true } : { success: true, data });
export const fail = (status: number, body: Record<string, unknown>) => NextResponse.json({ success: false, ...body }, { status });

export const newSid = () => crypto.randomBytes(12).toString('hex');

export async function readBody(req: Request): Promise<any> {
  try { return await req.json(); } catch { return {}; }
}

function clientIp(req: Request) {
  const fwd = req.headers.get('x-forwarded-for');
  return (fwd ? fwd.split(',')[0] : req.headers.get('x-real-ip') || 'local').trim();
}

// In-memory per-IP rate limit (same limits as express-rate-limit on nexa.v1). On serverless each
// instance keeps its own counters, so this is best-effort spam protection, not a hard guarantee.
const buckets = new Map<string, { count: number; reset: number }>();
export function limited(req: Request, name: string, max: number, windowMs: number) {
  const now = Date.now();
  const key = `${name}:${clientIp(req)}`;
  let b = buckets.get(key);
  if (!b || b.reset <= now) { b = { count: 0, reset: now + windowMs }; buckets.set(key, b); }
  b.count += 1;
  if (buckets.size > 5000) buckets.forEach((v, k) => { if (v.reset <= now) buckets.delete(k); });
  return b.count > max;
}

export const TOO_MANY = 'Премногу обиди. Обидете се повторно подоцна.';
export const tooMany = (message = TOO_MANY) => fail(429, { message });
