import { validateContactForm, type ContactFormData } from '../src/utils/validation';
import { formatTariffNote, getTariffByVehicleName } from '../src/data/tariffs';

export interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  ALLOWED_ORIGINS?: string;
}

const DEFAULT_TO_EMAIL = 'travelsmdholidays@gmail.com';
const MAX_BODY_BYTES = 16_384;
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

function jsonResponse(body: Record<string, unknown>, status = 200, extraHeaders?: HeadersInit): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    ...extraHeaders,
  });
  return new Response(JSON.stringify(body), { status, headers });
}

function getCorsHeaders(request: Request, env: Env): Record<string, string> {
  const origin = request.headers.get('Origin');
  if (!origin) return {};

  const requestOrigin = new URL(request.url).origin;
  const configured = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  if (origin === requestOrigin || configured.includes(origin)) {
    return {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin',
    };
  }
  return {};
}

function cleanSingleLine(value: string, maxLen = 200): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(value: string, maxLen = 2000): string {
  return value.replace(/\r\n/g, '\n').trim().slice(0, maxLen);
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailContent(data: ContactFormData, tariffNote?: string): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `New Trip Enquiry — ${cleanSingleLine(data.vehicle, 80)} (${cleanSingleLine(data.acPreference, 40)})`;

  const rows: Array<[string, string]> = [
    ['Customer Name', data.fullName],
    ['Phone / WhatsApp', data.phone],
    ['Vehicle Selection', data.vehicle],
    ['AC / Non-AC Preference', data.acPreference],
    ...(tariffNote ? [['Rate Details', tariffNote] as [string, string]] : []),
    ['Pickup Location', data.pickup],
    ['Destination', data.destination],
    ['Journey Date', data.travelDate],
    ['Passenger Count', data.passengers],
    ...(data.message ? [['Additional Message', data.message] as [string, string]] : []),
  ];

  const text = [
    'New trip enquiry received via the MD HOLIDAYS website:',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    '— Sent via Qryptex (https://qryptex.in)',
  ].join('\n');

  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e6dde1;font-size:13px;font-weight:600;color:#52484d;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e6dde1;font-size:14px;color:#1c191b;white-space:pre-line;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#f7f3f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1c191b;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e6dde1;border-radius:4px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#1c191b;border-bottom:3px solid #dc3e78;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#fce7ef;">MD HOLIDAYS &middot; TOURS AND TRAVELS</div>
          <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;color:#ffffff;">New Trip Enquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 10px 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${htmlRows}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:14px 24px;background:#fdf2f6;border-top:1px solid #f4c6d7;font-size:12px;color:#52484d;">
          Delivered by <a href="https://qryptex.in" style="color:#a82256;font-weight:600;text-decoration:none;">Qryptex</a>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text, html };
}

async function handleContactPost(request: Request, env: Env): Promise<Response> {
  const corsHeaders = getCorsHeaders(request, env);

  const origin = request.headers.get('Origin');
  if (origin && !corsHeaders['Access-Control-Allow-Origin']) {
    return jsonResponse({ ok: false, error: 'Origin not allowed.' }, 403);
  }

  const contentLength = Number(request.headers.get('Content-Length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413, corsHeaders);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Unable to read request body.' }, 400, corsHeaders);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413, corsHeaders);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400, corsHeaders);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return jsonResponse({ ok: false, error: 'Invalid enquiry payload.' }, 400, corsHeaders);
  }

  const input = parsed as Record<string, unknown>;

  // Honeypot field: silently pretend success to avoid signaling spam bots
  if (typeof input.website === 'string' && input.website.trim().length > 0) {
    return jsonResponse({ ok: true }, 200, corsHeaders);
  }

  const data: ContactFormData = {
    fullName: typeof input.fullName === 'string' ? cleanSingleLine(input.fullName, 120) : '',
    phone: typeof input.phone === 'string' ? cleanSingleLine(input.phone, 30) : '',
    vehicle: typeof input.vehicle === 'string' ? cleanSingleLine(input.vehicle, 100) : '',
    acPreference: typeof input.acPreference === 'string' ? cleanSingleLine(input.acPreference, 40) : '',
    pickup: typeof input.pickup === 'string' ? cleanSingleLine(input.pickup, 200) : '',
    destination: typeof input.destination === 'string' ? cleanSingleLine(input.destination, 200) : '',
    travelDate: typeof input.travelDate === 'string' ? cleanSingleLine(input.travelDate, 20) : '',
    passengers: typeof input.passengers === 'string' ? cleanSingleLine(input.passengers, 10) : '',
    message: typeof input.message === 'string' ? cleanMultiLine(input.message, 2000) : '',
  };

  const errors = validateContactForm(data);
  if (Object.keys(errors).length > 0) {
    return jsonResponse(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors: errors },
      400,
      corsHeaders
    );
  }

  const apiKey = env.RESEND_API_KEY?.trim();
  const fromEmail = env.RESEND_FROM_EMAIL?.trim();
  const toEmail = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL;

  if (!apiKey || !fromEmail) {
    return jsonResponse(
      {
        ok: false,
        error: 'Email delivery is not configured yet. Please send via WhatsApp or email directly.',
      },
      503,
      corsHeaders
    );
  }

  const tariff = getTariffByVehicleName(data.vehicle);
  const { subject, text, html } = buildEmailContent(
    data,
    tariff ? formatTariffNote(tariff) : undefined
  );

  try {
    const resendRes = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errorText = await resendRes.text().catch(() => '');
      console.error('Resend API error:', resendRes.status, errorText);
      return jsonResponse(
        {
          ok: false,
          error: 'Could not send email right now. Please use WhatsApp, email, or copy below.',
        },
        502,
        corsHeaders
      );
    }

    const result = (await resendRes.json().catch(() => ({}))) as { id?: string };
    return jsonResponse({ ok: true, id: result.id ?? null }, 200, corsHeaders);
  } catch (err) {
    console.error('Resend fetch failed:', err);
    return jsonResponse(
      {
        ok: false,
        error: 'Network error while sending email. Please use WhatsApp, email, or copy below.',
      },
      502,
      corsHeaders
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') {
      if (request.method === 'OPTIONS') {
        const corsHeaders = getCorsHeaders(request, env);
        return new Response(null, { status: 204, headers: corsHeaders });
      }
      if (request.method === 'POST') {
        return handleContactPost(request, env);
      }
      return jsonResponse(
        { ok: false, error: 'Method not allowed.' },
        405,
        { Allow: 'POST, OPTIONS', ...getCorsHeaders(request, env) }
      );
    }

    return env.ASSETS.fetch(request);
  },
};
