// RedGrowth Worker: static site (dist/) + direct audit form endpoint.
// POST /api/audit -> validates -> emails hello@redgrowth.partners via
// Cloudflare Email Sending binding (verified destination, free plan).
const TO = 'hello@redgrowth.partners';
const FROM = 'audit@redgrowth.partners';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function clean(v, max) {
  return String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/audit') {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ error: 'Invalid request.' }, 400);
    }
    // Honeypot: bots fill it, humans never see it.
    if (data.company_website) return json({ ok: true });

    const name = clean(data.name, 120);
    const email = clean(data.email, 254);
    const domain = clean(data.domain, 200);
    const accountType = clean(data.account_type, 40);
    const notes = String(data.notes ?? '').trim().slice(0, 3000);

    if (!name || !domain || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Please fill name, a valid work email, and your domain.' }, 400);
    }

    try {
      await env.EMAIL.send({
        to: TO,
        from: { email: FROM, name: 'RedGrowth Website' },
        replyTo: email,
        subject: `Free AI Visibility Check Request — ${domain}`,
        text: [
          `Account type: ${accountType}`,
          `Name: ${name}`,
          `Domain: ${domain}`,
          `Work email: ${email}`,
          '',
          'Notes:',
          notes || '(none)',
        ].join('\n'),
      });
      return json({ ok: true });
    } catch (err) {
      console.error('audit email failed', err && err.code, err && err.message);
      return json(
        { error: 'Could not send right now. Please email hello@redgrowth.partners directly.', code: (err && err.code) || 'unknown' },
        502
      );
    }
  },
};
