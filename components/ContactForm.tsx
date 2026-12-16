"use client";
import { useState } from "react";
import { profile } from "@/lib/data";
type Errors = Partial<Record<"name" | "email" | "message", string>>;
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = { name: String(f.get("name") || "").trim(), email: String(f.get("email") || "").trim(), message: String(f.get("message") || "").trim() };
    const err: Errors = {};
    if (v.name.length < 2) err.name = "Enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) err.email = "Enter a valid email address, like name@example.com.";
    if (v.message.length < 10) err.message = "Write a message of at least 10 characters.";
    setErrors(err); if (Object.keys(err).length) return;
    if (!endpoint) {
      const to = profile.email.replace(/[\[\]]/g, "");
      window.location.href = `mailto:${to}?subject=${encodeURIComponent(`Portfolio message from ${v.name}`)}&body=${encodeURIComponent(`${v.message}\n\nFrom: ${v.name} (${v.email})`)}`;
      setStatus("sent"); return;
    }
    setStatus("sending");
    try {
      const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!r.ok) throw new Error(); setStatus("sent"); e.currentTarget.reset();
    } catch { setStatus("error"); }
  }
  const field = "mt-2 w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white placeholder:text-zinc-600 focus:border-volt focus:outline-none focus:ring-2 focus:ring-volt/40";
  const Err = ({ id, m }: { id: string; m?: string }) => m ? <p id={id} role="alert" className="mt-1.5 text-sm text-red-400">{m}</p> : null;
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
      <div><label htmlFor="name" className="text-sm font-medium text-white">Name</label>
        <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="name-e" /><Err id="name-e" m={errors.name} /></div>
      <div><label htmlFor="email" className="text-sm font-medium text-white">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="email-e" /><Err id="email-e" m={errors.email} /></div>
      <div><label htmlFor="message" className="text-sm font-medium text-white">Message</label>
        <textarea id="message" name="message" rows={5} className={field} aria-invalid={!!errors.message} aria-describedby="message-e" /><Err id="message-e" m={errors.message} /></div>
      <button disabled={status === "sending"} className="rounded-full bg-volt px-7 py-3 font-medium text-white shadow-[0_0_28px_-6px_rgba(47,123,255,.9)] transition hover:bg-volt-soft hover:text-black disabled:opacity-60">{status === "sending" ? "Sending…" : "Send message"}</button>
      <p aria-live="polite" className={`text-sm ${status === "error" ? "text-red-400" : "text-volt-soft"}`}>
        {status === "sent" && (endpoint ? "Message sent. I'll reply by email." : "Your email app should open with the message ready to send.")}
        {status === "error" && "The message didn't send. Check your connection and try again, or email me directly."}
      </p>
    </form>
  );
}
