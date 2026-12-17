"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";

export default function ShareButton({ title, label = "Share this event" }: { title: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared" | "error">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const announce = (next: "copied" | "shared" | "error") => {
    setStatus(next);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2800);
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title, text: `${title} — Friendly Faces`, url });
        announce("shared");
        return;
      }
    } catch (error) {
      // User dismissed the native share sheet — not an error.
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(url);
      announce("copied");
    } catch {
      // Last-resort fallback for older browsers or denied clipboard access.
      window.prompt("Copy this link to share:", url);
      announce("error");
    }
  };

  const message =
    status === "copied"
      ? "Link copied to clipboard."
      : status === "shared"
        ? "Thanks for sharing."
        : status === "error"
          ? "Copy the link from the prompt."
          : "";

  return (
    <div className="share">
      <button type="button" className="share__btn" onClick={share}>
        {status === "copied" || status === "shared" ? <Check aria-hidden="true" /> : <Share2 aria-hidden="true" />}
        {status === "copied" ? "Link copied" : label}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
}
