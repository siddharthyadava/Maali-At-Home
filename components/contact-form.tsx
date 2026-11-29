"use client";

import { useState } from "react";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(payload.message ?? "Unable to send your message.");
      form.reset();
      setMessage(payload.message ?? "Thanks. We will get back to you soon.");
      setState("success");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send your message.");
      setState("error");
    }
  }

  return (
    <form onSubmit={submit}>
      <div className="form-grid">
        <div className="field"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" required minLength={2} /></div>
        <div className="field"><label htmlFor="contact-email">Email *</label><input id="contact-email" name="email" type="email" required /></div>
        <div className="field"><label htmlFor="contact-phone">Phone</label><input id="contact-phone" name="phone" type="tel" /></div>
        <div className="field"><label htmlFor="contact-subject">Subject</label><input id="contact-subject" name="subject" /></div>
        <div className="field field-full"><label htmlFor="contact-message">Message *</label><textarea id="contact-message" name="message" required minLength={10} /></div>
      </div>
      <button className="button button-dark" disabled={state === "loading"} type="submit">{state === "loading" ? "Sending…" : "Send message"}</button>
      {state === "success" ? <p className="form-status" role="status">{message}</p> : null}
      {state === "error" ? <p className="form-status form-status-error" role="alert">{message}</p> : null}
    </form>
  );
}
