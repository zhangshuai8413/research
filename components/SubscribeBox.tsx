"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

const SUBSCRIBED_KEY = "clear_ledger_subscribed_email_v1";

export function SubscribeBox({
  locale,
  sourceBookId,
  variant = "hall",
}: {
  locale: Locale;
  sourceBookId?: string;
  variant?: "hall" | "reader";
}) {
  const ui = copyOf(locale);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [savedEmail, setSavedEmail] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(SUBSCRIBED_KEY);
      if (stored) setSavedEmail(stored);
    } catch {
      // ignore storage errors
    }
  }, []);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || status === "submitting") return;

    setStatus("submitting");
    setMessage(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          locale,
          sourceBookId: sourceBookId ?? null,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(
          data.error === "invalid_email" ? ui.subscribeInvalidEmail : ui.subscribeError,
        );
        return;
      }

      setStatus("done");
      setSavedEmail(trimmed);
      setMessage(ui.subscribeDone);
      try {
        window.localStorage.setItem(SUBSCRIBED_KEY, trimmed);
      } catch {
        // ignore storage errors
      }
    } catch {
      setStatus("error");
      setMessage(ui.subscribeError);
    }
  }

  return (
    <section
      className={variant === "reader" ? "subscribe-box is-reader" : "subscribe-box is-hall"}
      aria-label={ui.subscribeTitle}
    >
      <div className="subscribe-copy">
        <span className="subscribe-kicker">{ui.subscribeKicker}</span>
        <h3 className="subscribe-title">{ui.subscribeTitle}</h3>
        <p className="subscribe-desc">{ui.subscribeDesc}</p>
      </div>

      {savedEmail && status !== "error" ? (
        <div className="subscribe-done" role="status">
          <span className="subscribe-done-dot" aria-hidden="true">
            ✓
          </span>
          <span>{message ?? ui.subscribeDone}</span>
        </div>
      ) : (
        <form className="subscribe-form" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            className="subscribe-input"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "error") {
                setStatus("idle");
                setMessage(null);
              }
            }}
            placeholder={ui.subscribePlaceholder}
            aria-label={ui.subscribePlaceholder}
            required
          />
          <button
            type="submit"
            className="subscribe-submit"
            disabled={status === "submitting" || !email.trim()}
          >
            {status === "submitting" ? ui.subscribeSubmitting : ui.subscribeCta}
          </button>
          {message && status === "error" ? (
            <p className="subscribe-error" role="alert">
              {message}
            </p>
          ) : null}
        </form>
      )}
    </section>
  );
}
