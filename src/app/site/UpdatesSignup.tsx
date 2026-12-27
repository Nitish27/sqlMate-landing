"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";

import { type DownloadArtifact } from "../downloads";
import { submitDownloadLead } from "../downloadTelemetry";

interface UpdatesSignupProps {
  artifact: DownloadArtifact;
  source: string;
}

/** The optional email form shown after a download starts. */
export function UpdatesSignup({ artifact, source }: UpdatesSignupProps) {
  const emailId = useId();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    const form = new FormData(event.currentTarget);
    setStatus("submitting");
    const submitted = await submitDownloadLead({
      email: String(form.get("email") ?? "").trim(),
      usage_type: form.get("usage_type") === "organization" ? "organization" : "personal",
      source,
      channel: artifact.channel,
      version: artifact.version,
    });
    setStatus(submitted ? "success" : "error");
  };

  if (status === "success") return <p role="status">You&apos;re on the list. We&apos;ll send you release notes and product updates.</p>;

  return (
    <form className="updates-form" onSubmit={handleSubmit}>
      <p>Get release notes and product updates. Your download works without signing up.</p>
      <div className="updates-fields">
        <label htmlFor={emailId}>
          Email address
          <input id={emailId} name="email" type="email" autoComplete="email" placeholder="you@example.com" required disabled={status === "submitting"} />
        </label>
        <label htmlFor={`${emailId}-usage`}>
          How will you use sqlMate?
          <select id={`${emailId}-usage`} name="usage_type" disabled={status === "submitting"}>
            <option value="personal">Personal use</option>
            <option value="organization">For a team or organization</option>
          </select>
        </label>
      </div>
      <p className="small muted">By signing up, you agree to receive product updates. <Link href="/privacy/">Privacy policy</Link></p>
      {status === "error" && <p role="alert" className="form-error">We couldn&apos;t save your details. Please try again.</p>}
      <button type="submit" className="button" disabled={status === "submitting"}>{status === "submitting" ? "Saving…" : "Email me release notes"}</button>
    </form>
  );
}
