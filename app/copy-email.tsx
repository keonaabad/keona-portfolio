"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { track } from "@vercel/analytics";

const email = "keonaabad2004@gmail.com";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    track("Email Copied");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <span className="contact-link-wrap">
      <button
        className="contact-link"
        type="button"
        onClick={copyEmail}
        aria-label={copied ? "Email copied" : `Copy ${email} to clipboard`}
      >
        <Mail aria-hidden="true" />
        <span>{email}</span>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email copied to clipboard" : ""}
        </span>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <span className="copy-toast" data-visible={copied} aria-hidden="true">
        Copied to clipboard
      </span>
    </span>
  );
}
