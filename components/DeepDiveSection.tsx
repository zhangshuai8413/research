"use client";

import { useEffect, useId, useRef, useState } from "react";
import { GlossaryText } from "@/components/GlossaryText";
import { trackEvent } from "@/lib/analytics/client";
import type { DeepDiveItem, DeepDiveMore, Locale } from "@/lib/types";

const UI_TEXT: Record<
  Locale,
  {
    sectionLabel: string;
    expandAll: string;
    collapseAll: string;
    close: string;
    layerHint: string;
  }
> = {
  zh: {
    sectionLabel: "按需深挖",
    expandAll: "展开全部",
    collapseAll: "收起全部",
    close: "关闭",
    layerHint: "点开感兴趣的问题，不想看直接跳过",
  },
  en: {
    sectionLabel: "Optional Deep Dives",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    close: "Close",
    layerHint: "Open only what you want to unpack",
  },
  ja: {
    sectionLabel: "深掘り解説",
    expandAll: "すべて開く",
    collapseAll: "すべて閉じる",
    close: "閉じる",
    layerHint: "気になる論点だけ開いて読めます",
  },
  ko: {
    sectionLabel: "심층 해설",
    expandAll: "모두 펼치기",
    collapseAll: "모두 접기",
    close: "닫기",
    layerHint: "궁금한 항목만 펼쳐서 보세요",
  },
};

export function DeepDiveSection({
  items,
  locale,
  chapterId,
}: {
  items: DeepDiveItem[];
  locale: Locale;
  chapterId?: string;
}) {
  const ui = UI_TEXT[locale] ?? UI_TEXT.zh;
  const headingId = useId();
  const dialogTitleId = useId();
  const sectionRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const bulkTogglingRef = useRef(false);

  const [allExpanded, setAllExpanded] = useState(false);
  const [activeMore, setActiveMore] = useState<DeepDiveMore | null>(null);

  // Sync with global reading density preference ("progressive" | "expanded")
  useEffect(() => {
    const applyMode = (expanded: boolean) => {
      const root = sectionRef.current;
      if (!root) return;
      bulkTogglingRef.current = true;
      const detailsList = root.querySelectorAll<HTMLDetailsElement>(":scope > details");
      detailsList.forEach((el) => {
        el.open = expanded;
      });
      setAllExpanded(expanded);
      queueMicrotask(() => {
        bulkTogglingRef.current = false;
      });
    };

    try {
      if (window.localStorage.getItem("research-deepdive-mode") === "expanded") {
        applyMode(true);
      }
    } catch {
      // ignore storage errors
    }

    const onDensityChange = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: string }>).detail;
      applyMode(detail?.mode === "expanded");
    };
    window.addEventListener("research:density-change", onDensityChange);
    return () => window.removeEventListener("research:density-change", onDensityChange);
  }, []);

  // Sync Layer 3 native modal <dialog> with showModal() and Safari light-dismiss fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeMore) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeMore]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setActiveMore(null);
    };

    // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
    const handleBackdropClick = (event: MouseEvent) => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, []);

  const syncAllExpandedState = () => {
    const root = sectionRef.current;
    if (!root) return;
    const detailsList = Array.from(root.querySelectorAll<HTMLDetailsElement>(":scope > details"));
    setAllExpanded(detailsList.length > 0 && detailsList.every((el) => el.open));
  };

  const handleToggleAll = () => {
    const root = sectionRef.current;
    if (!root) return;
    const next = !allExpanded;
    bulkTogglingRef.current = true;
    const detailsList = root.querySelectorAll<HTMLDetailsElement>(":scope > details");
    detailsList.forEach((el) => {
      el.open = next;
    });
    setAllExpanded(next);
    trackEvent("deep_dive_toggle_all", {
      expanded: next,
      count: items.length,
      chapterId: chapterId ?? "",
      locale,
    });
    queueMicrotask(() => {
      bulkTogglingRef.current = false;
    });
  };

  return (
    <section
      ref={sectionRef}
      className="deep-dive-section"
      aria-labelledby={headingId}
    >
      <div className="deep-dive-head">
        <div className="deep-dive-head-copy">
          <span id={headingId} className="deep-dive-kicker">
            {ui.sectionLabel}
          </span>
          <span className="deep-dive-hint">{ui.layerHint}</span>
        </div>
        {items.length > 1 ? (
          <button
            type="button"
            className="deep-dive-toggle-all"
            aria-expanded={allExpanded}
            onClick={handleToggleAll}
          >
            {allExpanded ? ui.collapseAll : ui.expandAll}
          </button>
        ) : null}
      </div>

      {items.map((item) => (
        <details
          key={item.prompt}
          className="deep-dive-item"
          onToggle={(event) => {
            syncAllExpandedState();
            if (!bulkTogglingRef.current && event.currentTarget.open) {
              trackEvent("deep_dive_open", {
                prompt: item.prompt.slice(0, 60),
                tag: item.tag ?? "",
                chapterId: chapterId ?? "",
                locale,
              });
            }
          }}
        >
          <summary className="deep-dive-summary">
            <span className="deep-dive-summary-text">
              {item.tag ? <span className="deep-dive-tag">{item.tag}</span> : null}
              <span className="deep-dive-prompt">{item.prompt}</span>
            </span>
          </summary>

          <div className="deep-dive-body">
            {item.summary ? (
              <p className="deep-dive-lead">
                <GlossaryText text={item.summary} locale={locale} />
              </p>
            ) : null}

            <ul className="deep-dive-points">
              {item.points.map((pt) => (
                <li key={pt.label} className="deep-dive-point">
                  <div className="deep-dive-point-head">
                    <strong className="deep-dive-point-label">{pt.label}</strong>
                    {pt.value ? (
                      <span className="deep-dive-point-val">{pt.value}</span>
                    ) : null}
                  </div>
                  <p className="deep-dive-point-text">
                    <GlossaryText text={pt.text} locale={locale} />
                  </p>
                </li>
              ))}
            </ul>

            {item.more ? (
              <div className="deep-dive-more-bar">
                <button
                  type="button"
                  className="deep-dive-more-btn"
                  onClick={() => {
                    if (item.more) {
                      trackEvent("deep_dive_more_open", {
                        title: item.more.title.slice(0, 60),
                        tag: item.tag ?? "",
                        chapterId: chapterId ?? "",
                        locale,
                      });
                    }
                    setActiveMore(item.more ?? null);
                  }}
                >
                  <span>{item.more.buttonLabel}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : null}
          </div>
        </details>
      ))}

      <dialog
        ref={dialogRef}
        className="deep-dive-dialog"
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeMore ? (
          <div className="deep-dive-dialog-shell">
            <div className="deep-dive-dialog-head">
              <h3 id={dialogTitleId} className="deep-dive-dialog-title">
                {activeMore.title}
              </h3>
              <button
                type="button"
                className="deep-dive-dialog-close"
                onClick={() => dialogRef.current?.close()}
              >
                {ui.close}
              </button>
            </div>

            <div className="deep-dive-dialog-body">
              {activeMore.intro ? (
                <p className="deep-dive-dialog-intro">
                  <GlossaryText text={activeMore.intro} locale={locale} />
                </p>
              ) : null}

              {activeMore.items?.length ? (
                <dl className="deep-dive-dialog-list">
                  {activeMore.items.map((row) => (
                    <div key={row.label} className="deep-dive-dialog-row">
                      <dt>{row.label}</dt>
                      <dd>
                        <strong>{row.value}</strong>
                        {row.note ? (
                          <span className="deep-dive-dialog-note">
                            <GlossaryText text={row.note} locale={locale} />
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}

              {activeMore.body ? (
                <p className="deep-dive-dialog-text">
                  <GlossaryText text={activeMore.body} locale={locale} />
                </p>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
