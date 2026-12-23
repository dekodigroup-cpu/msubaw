"use client";
import { useRef, useState } from "react";
import { EMAIL, FORM, SITE_URL } from "@/lib/site";

type Errors = { name?: string; email?: string };
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const last = useRef<Record<string, string>>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "busy") return;
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const err: Errors = {};
    if (!d.name.trim()) err.name = "This field is required";
    if (!d.email.trim()) err.email = "This field is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) err.email = "Please enter a valid email";
    setErrors(err);
    const bad = Object.keys(err)[0];
    if (bad) { (form.elements.namedItem(bad) as HTMLElement).focus(); return; }
    last.current = d;
    setState("busy");
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${FORM.to}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, _replyto: d.email, _subject: `Stay Connected: ${d.name}` }),
      });
      // FormSubmit can answer 200 with success "false", for example before activation.
      const answer = await r.json();
      setState(r.ok && String(answer.success) === "true" ? "sent" : "failed");
    } catch { setState("failed"); }
  }
  if (state === "sent") return <p className="form-note" role="status">Thank you for contacting us.<br />We will get back to you as soon as possible</p>;
  const field = (name: string, label: string, type = "text", auto?: string, error?: string) => (
    <div className={`field f-${name}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      <input id={`f-${name}`} name={name} type={type} autoComplete={auto} maxLength={name === "message" ? 5000 : 200} aria-invalid={!!error} aria-describedby={error ? `e-${name}` : undefined} />
      {error && <span id={`e-${name}`} className="field-error" role="alert">{error}</span>}
    </div>
  );
  const d = last.current;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Message from msubaw.com")}&body=${encodeURIComponent(`${d.message ?? ""}\n\n${d.name ?? ""}\n${d.phone ?? ""}`)}`;
  return (
    <form className="form" action={`https://formsubmit.co/${FORM.to}`} method="POST" onSubmit={submit} noValidate>
      <input type="hidden" name="_cc" value={FORM.cc} />
      <input type="hidden" name="_subject" value="Stay Connected: message from msubaw.com" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={SITE_URL} />
      {field("name", "Name", "text", "name", errors.name)}
      {field("phone", "Phone", "tel", "tel")}
      {field("email", "Email", "email", "email", errors.email)}
      {field("message", "Message")}
      <div className="trap" aria-hidden="true"><label>Website<input name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="btn submit" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending" : "Submit"}</button>
      {state === "failed" && <p className="form-note" role="alert">Oops, there was an error sending your message.<br /><a href={mail}>Email it to {EMAIL} instead</a></p>}
    </form>
  );
}
