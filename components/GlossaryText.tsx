"use client";

import { useMemo, useState } from "react";
import { trackEvent } from "@/lib/analytics/client";
import { glossary, type GlossaryEntry } from "@/lib/glossary";
import type { Locale } from "@/lib/types";

type Segment = { text: string; entry?: GlossaryEntry };

function splitWithGlossary(text: string, entries: GlossaryEntry[], locale: Locale): Segment[] {
  if (!text || entries.length === 0) return [{ text }];

  const sorted = [...entries].sort((a, b) => b.term.length - a.term.length);
  const escaped = sorted.map((e) => e.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const flags = locale === "en" ? "gi" : "g";
  const pattern = locale === "en" ? `\\b(${escaped.join("|")})\\b` : `(${escaped.join("|")})`;
  const regex = new RegExp(pattern, flags);

  const byKey = new Map<string, GlossaryEntry>();
  for (const entry of sorted) {
    byKey.set(locale === "en" ? entry.term.toLowerCase() : entry.term, entry);
  }

  const seen = new Set<string>();
  const segments: Segment[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const matched = match[0];
    const key = locale === "en" ? matched.toLowerCase() : matched;
    const entry = byKey.get(key);
    if (!entry || seen.has(key)) continue;

    seen.add(key);
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index) });
    }
    segments.push({ text: matched, entry });
    lastIndex = match.index + matched.length;
  }

  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ text }];
}

export function GlossaryText({
  text,
  locale,
}: {
  text: string;
  locale: Locale;
}) {
  const [active, setActive] = useState<GlossaryEntry | null>(null);
  const hasExactGlossary = Boolean(glossary[locale]);
  const effectiveLocale: Locale = hasExactGlossary ? locale : locale === "ja" || locale === "ko" ? "en" : locale;
  const entries = glossary[effectiveLocale] ?? [];
  const segments = useMemo(
    () => splitWithGlossary(text, entries, effectiveLocale),
    [text, entries, effectiveLocale]
  );

  return (
    <>
      {segments.map((segment, index) => {
        if (!segment.entry) return <span key={index}>{segment.text}</span>;
        const entry = segment.entry;
        const isOpen = active?.term === entry.term;
        return (
          <button
            key={`${entry.term}-${index}`}
            type="button"
            className={isOpen ? "glossary-term is-open" : "glossary-term"}
            aria-expanded={isOpen}
            onClick={() => {
              if (!isOpen) {
                trackEvent("glossary_click", { term: entry.term, locale });
              }
              setActive(isOpen ? null : entry);
            }}
          >
            {segment.text}
          </button>
        );
      })}
      {active ? (
        <span className="glossary-pop" role="note">
          <strong>{active.term}：</strong>
          {active.plain}
          <button
            type="button"
            className="glossary-close"
            aria-label={
              locale === "zh"
                ? "关闭解释"
                : locale === "ja"
                  ? "説明を閉じる"
                  : locale === "ko"
                    ? "설명 닫기"
                    : "Close"
            }
            onClick={() => setActive(null)}
          >
            ×
          </button>
        </span>
      ) : null}
    </>
  );
}
