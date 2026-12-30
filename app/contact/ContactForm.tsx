"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (response.status === 204) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus(response.status === 400 ? "invalid" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form aria-label="Contact Brandon" className="contact-form" onSubmit={submit} method="post">
      <div className="field-row"><label>First name *<input required name="first-name" maxLength={100} autoComplete="given-name" /></label><label>Last name *<input required name="last-name" maxLength={100} autoComplete="family-name" /></label></div>
      <label>Email *<input required type="email" name="email" autoComplete="email" /></label>
      <label>Company<input name="company" maxLength={200} autoComplete="organization" /></label>
      <label>Message *<textarea required name="message" maxLength={5000} rows={5} /></label>
      <input type="hidden" name="website" />
      <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status" className="mt-4">
        {status === "sent" && "Thank you. Your message was submitted."}
        {status === "invalid" && "Please check your name, email, and message."}
        {status === "error" && "Unable to send. Please email brandongraser@gmail.com directly."}
      </p>
    </form>
  );
}
