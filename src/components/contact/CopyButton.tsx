"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

function legacyCopy(text: string) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "0";
  ta.style.left = "0";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  const ok = document.execCommand("copy");
  document.body.removeChild(ta);
  if (!ok) throw new Error("Copy command was rejected");
}

type CopyButtonProps = {
  value: string;
  label: string;
  className?: string;
};

export default function CopyButton({ value, label, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const onCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        legacyCopy(value);
      }
      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
      setCopied(false);
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 2200);
  };

  return (
    <button
      type="button"
      className={`copy-btn${className ? ` ${className}` : ""}`}
      onClick={onCopy}
      data-copied={copied ? "true" : "false"}
      aria-label={copied ? `${label} copied` : `Copy ${label} to clipboard`}
    >
      {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-hidden="true">{copied ? "Copied" : failed ? "Select & copy" : "Copy"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${label} copied to clipboard` : failed ? "Could not copy automatically. Please select the text and copy it." : ""}
      </span>
    </button>
  );
}
