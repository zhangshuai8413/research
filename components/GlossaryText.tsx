"use client";

import { useId, useMemo, useState } from "react";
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

function closeLabelOf(locale: Locale): string {
  if (locale === "zh") return "关闭解释";
  if (locale === "ja") return "説明を閉じる";
  if (locale === "ko") return "설명 닫기";
  return "Close";
}

function kickerLabelOf(locale: Locale): string {
  if (locale === "zh") return "大白话词典";
  if (locale === "ja") return "用語のかみ砕き解説";
  if (locale === "ko") return "쉬운 용어 해설";
  return "Plain-English Glossary";
}

function GlossaryTermItem({
  matchedText,
  entry,
  locale,
}: {
  matchedText: string;
  entry: GlossaryEntry;
  locale: Locale;
}) {
  const uid = useId();
  const popId = `gl-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={isOpen ? "glossary-term is-open" : "glossary-term"}
        aria-expanded={isOpen}
        aria-controls={popId}
        popoverTarget={popId}
      >
        {matchedText}
      </button>
      <span
        id={popId}
        popover="auto"
        className="glossary-popover"
        role="note"
        onToggle={(event) => {
          const raw = event.nativeEvent as ToggleEvent | undefined;
          const nextOpen = raw?.newState === "open";
          setIsOpen(nextOpen);
          if (nextOpen) {
            trackEvent("glossary_click", { term: entry.term, locale });
          }
        }}
      >
        <span className="glossary-popover-head">
          <span className="glossary-popover-kicker">{kickerLabelOf(locale)}</span>
          <button
            type="button"
            className="glossary-close"
            popoverTarget={popId}
            popoverTargetAction="hide"
            aria-label={closeLabelOf(locale)}
          >
            ×
          </button>
        </span>
        <span className="glossary-popover-body">
          <strong className="glossary-popover-term">{entry.term}</strong>
          <span className="glossary-popover-plain">{entry.plain}</span>
        </span>
      </span>
    </>
  );
}

export function GlossaryText({
  text,
  locale,
}: {
  text: string;
  locale: Locale;
}) {
  const hasExactGlossary = Boolean(glossary[locale]);
  const effectiveLocale: Locale = hasExactGlossary
    ? locale
    : locale === "ja" || locale === "ko"
      ? "en"
      : locale;
  const entries = glossary[effectiveLocale] ?? [];
  const segments = useMemo(
    () => splitWithGlossary(text, entries, effectiveLocale),
    [text, entries, effectiveLocale],
  );

  return (
    <>
      {segments.map((segment, index) => {
        if (!segment.entry) return <span key={index}>{segment.text}</span>;
        return (
          <GlossaryTermItem
            key={`${segment.entry.term}-${index}`}
            matchedText={segment.text}
            entry={segment.entry}
            locale={locale}
          />
        );
      })}
    </>
  );
}
