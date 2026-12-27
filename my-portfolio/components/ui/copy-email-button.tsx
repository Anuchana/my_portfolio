"use client";

import { useState } from "react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus(`Copy failed — email is ${email}`);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copyEmail}
        className="mt-5 rounded-full border border-text/40 px-5 py-2.5 text-sm font-medium text-text transition-colors hover:bg-text hover:text-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-taupe-dark focus-visible:ring-offset-2 focus-visible:ring-offset-bg-footer"
      >
        {copied ? "Copied!" : "Copy email"}
      </button>
      <p role="status" className="sr-only">
        {status}
      </p>
    </>
  );
}
