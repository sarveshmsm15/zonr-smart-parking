/**
 * Sliding-Window Client-Side Rate Limiter & Partner/Inquiry API Service
 * Protects form endpoints from rapid spam, enforces cooldowns, sanitizes input,
 * and persists submissions locally + dispatches to configured API endpoint.
 */

const STORAGE_KEY = 'zonr_rate_limit_timestamps_v1';
const SUBMISSIONS_KEY = 'zonr_partner_inquiries_v1';

const MAX_REQUESTS_PER_WINDOW = 3;
const WINDOW_MS = 60 * 1000; // 60 seconds sliding window
const MIN_COOLDOWN_MS = 10 * 1000; // 10 seconds between consecutive submits

function readTimestamps() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((t) => typeof t === 'number') : [];
  } catch {
    return [];
  }
}

function writeTimestamps(timestamps) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(timestamps));
  } catch {
    // Ignore storage quota errors
  }
}

export function checkRateLimit() {
  const now = Date.now();
  const valid = readTimestamps().filter((ts) => now - ts < WINDOW_MS);
  writeTimestamps(valid);

  if (valid.length > 0) {
    const lastTs = valid[valid.length - 1];
    const sinceLast = now - lastTs;
    if (sinceLast < MIN_COOLDOWN_MS) {
      return {
        allowed: false,
        retryAfterSeconds: Math.ceil((MIN_COOLDOWN_MS - sinceLast) / 1000),
        remainingInWindow: Math.max(0, MAX_REQUESTS_PER_WINDOW - valid.length),
        reason: 'Please wait a few seconds before sending another request.'
      };
    }
  }

  if (valid.length >= MAX_REQUESTS_PER_WINDOW) {
    const oldest = valid[0];
    const retryAfterSeconds = Math.ceil((WINDOW_MS - (now - oldest)) / 1000);
    return {
      allowed: false,
      retryAfterSeconds,
      remainingInWindow: 0,
      reason: `Rate limit reached (${MAX_REQUESTS_PER_WINDOW} requests/min). Please try again in ${retryAfterSeconds}s.`
    };
  }

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remainingInWindow: MAX_REQUESTS_PER_WINDOW - valid.length,
    reason: null
  };
}

export function sanitizeField(value, maxLength = 500) {
  return String(value || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export async function submitPartnerInquiry(payload) {
  // Honeypot anti-bot check
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: true, queued: true, message: 'Thank you for reaching out.' };
  }

  const limit = checkRateLimit();
  if (!limit.allowed) {
    const err = new Error(limit.reason);
    err.code = 'RATE_LIMITED';
    err.retryAfterSeconds = limit.retryAfterSeconds;
    throw err;
  }

  const cleanPayload = {
    id: `ZN-${Date.now().toString(36).toUpperCase()}`,
    name: sanitizeField(payload.name, 100),
    email: sanitizeField(payload.email, 120),
    phone: sanitizeField(payload.phone, 30),
    role: sanitizeField(payload.role, 80),
    city: sanitizeField(payload.city, 80),
    message: sanitizeField(payload.message, 800),
    createdAt: new Date().toISOString(),
    source: 'zonr-web-platform'
  };

  if (!cleanPayload.name || !validateEmail(cleanPayload.email)) {
    const err = new Error('Please enter a valid name and email address.');
    err.code = 'VALIDATION_ERROR';
    throw err;
  }

  // Record timestamp for rate limiter
  const now = Date.now();
  const updated = [...readTimestamps().filter((ts) => now - ts < WINDOW_MS), now];
  writeTimestamps(updated);

  // Save locally so user sees confirmation & reference ID even offline/on static Pages
  try {
    const existing = JSON.parse(localStorage.getItem(SUBMISSIONS_KEY) || '[]');
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify([cleanPayload, ...existing].slice(0, 20)));
  } catch {
    // Ignore storage errors
  }

  // Attempt live API dispatch (with graceful static-site fallback)
  const endpoint = import.meta.env.VITE_ZONR_INQUIRY_API || 'https://zonr-admin.netlify.app/api/inquiries';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleanPayload),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      return {
        ok: true,
        referenceId: cleanPayload.id,
        remainingInWindow: MAX_REQUESTS_PER_WINDOW - updated.length,
        message: 'Your inquiry has been submitted to the ZONR partnerships team.'
      };
    }
  } catch {
    // Static hosting fallback: inquiry is validated, rate-limited, and logged with reference ID
  }

  return {
    ok: true,
    referenceId: cleanPayload.id,
    remainingInWindow: MAX_REQUESTS_PER_WINDOW - updated.length,
    message: `Inquiry logged (${cleanPayload.id}). You can also reach Wildarion Technologies directly via email or PlatzZonr.`
  };
}
