import { EMAIL } from "@/lib/site";

/** Delivers the Stay Connected form by email through Resend.
 *  Needs RESEND_API_KEY and CONTACT_FROM (a sender on a domain verified in Resend). */
export async function POST(req: Request) {
  let d: Record<string, unknown>;
  try { d = await req.json(); } catch { return Response.json({ ok: false }, { status: 400 }); }
  const s = (k: string, n: number) => String(d?.[k] ?? "").trim().slice(0, n);
  if (s("website", 200)) return Response.json({ ok: true }); // hidden field: only bots fill it
  const line = (v: string) => v.replace(/[\r\n]+/g, " ");
  const name = line(s("name", 200)), phone = line(s("phone", 200)), email = s("email", 200), message = s("message", 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false }, { status: 400 });
  const key = process.env.RESEND_API_KEY, from = process.env.CONTACT_FROM;
  if (!key || !from) { console.error("Contact form: RESEND_API_KEY or CONTACT_FROM is not set"); return Response.json({ ok: false }, { status: 503 }); }
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [process.env.CONTACT_TO || EMAIL], reply_to: email, subject: `Stay Connected: ${name}`, text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\n${message}` }),
  }).catch(() => null);
  if (!r?.ok) { console.error("Contact form: delivery failed", r?.status); return Response.json({ ok: false }, { status: 502 }); }
  return Response.json({ ok: true });
}
