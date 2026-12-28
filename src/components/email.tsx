"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/lib/portfolio";

export function Email() {
  const link = useRef<HTMLAnchorElement>(null);
  const [message, setMessage] = useState("");
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setMessage("Copied");
    } catch {
      const selection = window.getSelection();
      if (selection && link.current) {
        const range = document.createRange();
        range.selectNodeContents(link.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setMessage("Email selected");
      } else {
        setMessage("Copy manually");
      }
    }
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setMessage(""), 2300);
  }

  return (
    <div className="contact-email flex items-center">
      <a ref={link} href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="relative">
        <button
          type="button"
          className="icon-button copy-email"
          onClick={copyEmail}
          aria-label="Copy email address"
          title="Copy email address"
        >
          {message === "Copied" ? <Check size={20} /> : <Copy size={19} strokeWidth={1.7} />}
        </button>
        <span role="status" className="copy-status absolute font-mono">
          {message}
        </span>
      </div>
    </div>
  );
}
