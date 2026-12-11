// Contact form relay. The Discord webhook URL is a secret: it lives in the server-only
// CONTACT_WEBHOOK_URL environment variable, never in the repo or the browser bundle.
// ponytail: no rate limit here; put the route behind the host's firewall/rate limiting if it gets spammed.

const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request) {
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) return Response.json({ error: "Contact form is not configured." }, { status: 503 });

  const body = await request.json().catch(() => ({}));
  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const message = clean(body.message, 1800); // Discord messages cap at 2000 characters
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return Response.json({ error: "Name, a valid email and a message are required." }, { status: 400 });
  }

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    // allowed_mentions: visitors can't ping @everyone or roles from the form.
    body: JSON.stringify({ content: `**Name:** ${name}\n**Email:** ${email}\n**Message:** ${message}`, allowed_mentions: { parse: [] } }),
  });
  return res.ok ? Response.json({ ok: true }) : Response.json({ error: "Could not send the message." }, { status: 502 });
}
