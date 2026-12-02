"use client";

import { useEffect, useRef, useState } from "react";
import { getSessionId, getVisitorId, trackEvent } from "@/lib/analytics/client";

export function QuestionBox({
  locale,
  bookId,
  chapterId,
  title,
  hint,
  placeholder,
  submitLabel,
  doneLabel,
  errorLabel,
}: {
  locale: string;
  bookId: string;
  chapterId: string;
  title: string;
  hint: string;
  placeholder: string;
  submitLabel: string;
  doneLabel: string;
  errorLabel: string;
}) {
  const [body, setBody] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const zh = locale !== "en";
  const voteStorageKey = `cl_vote_${bookId}_${chapterId}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(voteStorageKey);
      if (saved === "up" || saved === "down") {
        setVote(saved);
      } else {
        setVote(null);
      }
    } catch {
      setVote(null);
    }
  }, [voteStorageKey]);

  function onVote(choice: "up" | "down") {
    if (vote !== null) return;
    setVote(choice);
    try {
      localStorage.setItem(voteStorageKey, choice);
    } catch {
      // ignore storage errors
    }
    trackEvent("chapter_vote", { vote: choice, bookId, chapterId, locale });
    if (choice === "down") {
      inputRef.current?.focus();
    }
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const text = body.trim();
    if (!text) return;
    setState("sending");
    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale,
          bookId,
          chapterId,
          body: text,
          sessionId: getSessionId(),
          visitorId: getVisitorId(),
        }),
      });
      if (!response.ok) {
        setState("error");
        return;
      }
      trackEvent("feedback_submit", { bookId, chapterId, locale });
      setBody("");
      setState("done");
    } catch {
      setState("error");
    }
  }

  return (
    <form className="question" onSubmit={onSubmit}>
      <div className="question-vote-row">
        <span className="question-vote-label">{zh ? "这一章看懂了吗？" : "Was this chapter clear?"}</span>
        <div className="question-vote-btns">
          <button
            type="button"
            className={`question-vote-btn${vote === "up" ? " is-active" : ""}`}
            onClick={() => onVote("up")}
            aria-pressed={vote === "up"}
            disabled={vote !== null}
          >
            {zh ? "👍 看懂了" : "👍 Clear"}
          </button>
          <button
            type="button"
            className={`question-vote-btn${vote === "down" ? " is-active is-down" : ""}`}
            onClick={() => onVote("down")}
            aria-pressed={vote === "down"}
            disabled={vote !== null}
          >
            {zh ? "🤔 没太懂" : "🤔 Unclear"}
          </button>
        </div>
        {vote === "up" ? (
          <span className="muted" style={{ fontSize: "12px" }}>
            {zh ? "收到，感谢反馈" : "Thanks for the feedback"}
          </span>
        ) : null}
        {vote === "down" ? (
          <span className="muted" style={{ fontSize: "12px" }}>
            {zh ? "欢迎在下面写一句哪里卡住了" : "Tell us below what felt unclear"}
          </span>
        ) : null}
      </div>

      <h2>{title}</h2>
      <p className="muted">{hint}</p>
      <textarea
        ref={inputRef}
        maxLength={500}
        value={body}
        placeholder={placeholder}
        onChange={(event) => setBody(event.target.value)}
      />
      <button className="text-button" type="submit" disabled={state === "sending" || body.trim().length === 0}>
        {submitLabel}
      </button>
      {state === "done" ? <p>{doneLabel}</p> : null}
      {state === "error" ? <p>{errorLabel}</p> : null}
    </form>
  );
}
