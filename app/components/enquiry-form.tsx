"use client";

import { useRef, useState, type FormEvent } from "react";
import { trackSuccessfulForm } from "../lib/analytics";

export function EnquiryForm({ application = false }: { application?: boolean }) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const requestId = useRef<string | null>(null);
  const submitting = useRef(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const resume = data.get("resume");
    setFailed(false);
    if (resume instanceof File && resume.size > 3 * 1024 * 1024) {
      setFailed(true);
      setStatus("Your CV must be 3 MB or smaller.");
      return;
    }
    requestId.current ??= crypto.randomUUID();
    data.set("kind", application ? "application" : "enquiry");
    data.set("requestId", requestId.current);
    submitting.current = true;
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/enquiry", { method: "POST", body: data, signal: AbortSignal.timeout(25000) });
      const result = await response.json().catch(() => ({ error: "We couldn’t send your message. Please try again or email support@gmfb.co.nz." }));
      if (!response.ok || result.success !== true) throw new Error(result.error || "We couldn’t send your message. Please try again.");
      if (!data.get("website")) trackSuccessfulForm(application);
      setStatus(application ? "Thanks — your application and CV have been sent. We’ll be in touch." : "Thanks — your enquiry has been sent. We’ll be in touch.");
      form.reset();
      requestId.current = null;
    } catch (cause) {
      setFailed(true);
      setStatus(cause instanceof Error && cause.name === "Error" && cause.message !== "Failed to fetch" ? cause.message : "We couldn’t send your message. Please try again or email support@gmfb.co.nz.");
    } finally {
      submitting.current = false;
      setPending(false);
    }
  };

  return (
    <form id={application ? "application-form" : "enquiry-form"} className="enquiry-form" onSubmit={submit} aria-busy={pending}>
      <h2>Tell us a bit about you.</h2>
      <div className="enquiry-form__trap" aria-hidden="true"><label>Leave this blank<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <div className="enquiry-form__row">
        <label><span>{application ? "Full name *" : "Name *"}</span><input name="name" autoComplete="name" placeholder={application ? "John Doe" : "Your name"} required maxLength={160} /></label>
        {application ? <label><span>Phone number *</span><input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required maxLength={40} /></label> : <label><span>Business name</span><input name="business" autoComplete="organization" placeholder="Your business" maxLength={160} /></label>}
      </div>
      <div className="enquiry-form__row">
        <label><span>Email *</span><input name="email" type="email" autoComplete="email" placeholder="you@business.co.nz" required maxLength={254} /></label>
        {application ? <label className="enquiry-form__upload"><span>CV / Resume * (PDF, DOC, DOCX · max 3 MB)</span><input name="resume" type="file" accept=".pdf,.doc,.docx" required /></label> : <label><span>Phone number</span><input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={40} /></label>}
      </div>
      <label className="enquiry-form__message"><span>{application ? "Additional notes" : "What can we help you with? *"}</span><textarea name="message" rows={4} placeholder={application ? "Tell us a little about yourself and the kind of role you’re looking for." : "Tell us about your business and what you want to achieve."} required={!application} maxLength={4000} /></label>
      <div className="enquiry-form__action"><p>{application ? "Your application and CV will be sent directly to our team." : "By submitting, you agree that we can contact you about your enquiry. No spam. Ever."}</p><button className="gmfb-button" type="submit" disabled={pending}>{pending ? "Sending…" : application ? "Send application" : "Let’s talk"}</button></div>
      {status && <p className="enquiry-form__status" role={failed ? "alert" : "status"}>{status}</p>}
    </form>
  );
}
