// Cloudflare Pages Function: Send contact email via EmailJS REST API
// Mirrors api/send-email.js (Vercel) so the site can be deployed to Cloudflare Pages at any time.
// Multi-layer Anti-Bot & Anti-Spam protection:
// 1. Honeypot trap (catches crawlers that autofill all input fields)
// 2. Time-trap verification (catches bots that submit in < 2.5 seconds)
// 3. Origin & Referer validation
// 4. In-memory IP rate limiting (max 3 emails per 10 minutes per IP)

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS_PER_WINDOW = 3;

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' }
  });
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitMap.set(ip, validTimestamps);
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

function isValidOrigin(request) {
  const origin = request.headers.get('origin') || '';
  const referer = request.headers.get('referer') || '';

  // Allow localhost (development), pedromg.dev and subdomains, plus Vercel/Pages previews
  const allowedHostRegex = /^(https?:\/\/([a-z0-9-]+\.)?pedromg\.dev|https:\/\/[a-z0-9-]+\.vercel\.app|https:\/\/[a-z0-9-]+\.pages\.dev|http:\/\/localhost(:\d+)?)/i;

  if (origin && !allowedHostRegex.test(origin)) {
    return false;
  }
  if (referer && !allowedHostRegex.test(referer)) {
    return false;
  }
  return true;
}

export async function onRequestPost({ request, env }) {
  let body = {};
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON body' }, 400);
  }

  const {
    email,
    subject,
    message,
    name,
    phone,
    company,
    projectType,
    budget,
    timeline,
    website,
    _gotcha,
    _timestamp
  } = body || {};

  // 1. Honeypot trap: if a bot filled the invisible website or _gotcha field
  if ((website && String(website).trim() !== '') || (_gotcha && String(_gotcha).trim() !== '')) {
    console.warn('[AntiBot] Honeypot triggered. Silently discarding spam submission.');
    return jsonResponse({ success: true, message: 'Email sent successfully' }, 200);
  }

  // 2. Time-trap: humans take at least 2.5 seconds to fill and submit
  if (_timestamp) {
    const elapsed = Date.now() - Number(_timestamp);
    if (elapsed < 2500) {
      console.warn(`[AntiBot] Time-trap triggered (${elapsed}ms). Silently discarding spam submission.`);
      return jsonResponse({ success: true, message: 'Email sent successfully' }, 200);
    }
  }

  // 3. Origin check: prevent direct curl/foreign site POST abuse
  if (!isValidOrigin(request)) {
    console.warn(
      '[AntiBot] Rejected request with invalid origin/referer:',
      request.headers.get('origin'),
      request.headers.get('referer')
    );
    return jsonResponse({ error: 'Forbidden: Invalid request origin' }, 403);
  }

  // 4. Rate limiting per IP
  const clientIp =
    request.headers.get('cf-connecting-ip') ||
    (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (clientIp !== 'unknown' && isRateLimited(clientIp)) {
    console.warn(`[AntiBot] Rate limit exceeded for IP: ${clientIp}`);
    return jsonResponse(
      {
        error: 'Has enviado demasiados mensajes recientemente. Por favor, inténtalo de nuevo en unos minutos.'
      },
      429
    );
  }

  if (!email || !subject || !message) {
    return jsonResponse({ error: 'Missing required fields: email, subject, message' }, 400);
  }

  const serviceId = (env.EMAILJS_SERVICE_ID || '').trim();
  const templateId = (env.EMAILJS_TEMPLATE_ID || '').trim();
  const publicKey = (env.EMAILJS_PUBLIC_KEY || env.EMAILJS_USER_ID || '').trim();
  const privateKey = (env.EMAILJS_PRIVATE_KEY || env.EMAILJS_ACCESS_TOKEN || '').trim();

  if (!serviceId || !templateId || !publicKey) {
    return jsonResponse(
      {
        error: 'Missing EmailJS configuration in Cloudflare Pages.',
        details: 'EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, and EMAILJS_PUBLIC_KEY must be configured in Cloudflare Pages > Settings > Environment variables.'
      },
      500
    );
  }

  const payload = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      email,
      user_email: email,
      from_email: email,
      from_name: name || email,
      name: name || '',
      phone: phone || '',
      company: company || '',
      project_type: projectType || '',
      budget: budget || '',
      timeline: timeline || '',
      reply_to: email,
      subject,
      message
    }
  };

  if (privateKey) {
    payload.accessToken = privateKey;
  }

  try {
    const origin = request.headers.get('origin') || 'https://www.pedromg.dev';

    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': origin,
        'Referer': `${origin}/`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => 'EmailJS API Error');
      console.error('[EmailJS Backend Error]:', response.status, errorText);
      return jsonResponse(
        {
          error: 'Failed to send email via EmailJS',
          details: errorText || `HTTP ${response.status}`
        },
        response.status >= 400 && response.status < 500 ? 400 : 502
      );
    }

    return jsonResponse(
      {
        success: true,
        message: 'Email sent successfully'
      },
      200
    );
  } catch (error) {
    console.error('[EmailJS Network Error]:', error);
    return jsonResponse(
      {
        error: 'Network error connecting to EmailJS',
        details: error?.message || String(error)
      },
      500
    );
  }
}

export async function onRequest() {
  return jsonResponse({ error: 'Method Not Allowed' }, 405);
}
