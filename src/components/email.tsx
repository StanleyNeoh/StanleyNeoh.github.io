"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/lib/portfolio";

export function Email() {
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copyEmail() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied");
      timeout.current = setTimeout(() => setMessage(""), 2300);
    } catch {
      // A long press can copy this address even if clipboard access was denied.
      setMessage(profile.email);
    }
  }

  return (
    <div className="contact-email flex items-center relative">
      <a href={`mailto:${profile.email}`} aria-label={`Email Stanley at ${profile.email}`}>
        <span className="full-email">{profile.email}</span>
        <span className="short-email">Email</span>
      </a>
      <button
        type="button" className="icon-button copy-email"
        onClick={copyEmail} aria-label="Copy email address" title="Copy email address"
      >
        {message === "Copied" ? <Check size={16} /> : <Copy size={15} strokeWidth={1.7} />}
      </button>
      <span role="status" className="copy-status absolute font-mono">{message}</span>
    </div>
  );
}
