"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { copyOf } from "@/lib/ui";

export function ZoomableBlock({
  locale,
  title,
  swipeable = false,
  children,
}: {
  locale: Locale;
  title?: string;
  swipeable?: boolean;
  children: ReactNode;
}) {
  const ui = copyOf(locale);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setOpen(false);
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        dialog.close();
      }
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="zoomable-block">
      <div className="zoomable-bar">
        {swipeable ? <span className="zoomable-swipe-hint">{ui.swipeHint}</span> : <span />}
        <button
          type="button"
          className="zoomable-trigger"
          aria-label={ui.zoomExpand}
          title={ui.zoomExpand}
          onClick={() => setOpen(true)}
        >
          <svg viewBox="0 0 18 18" width="13" height="13" aria-hidden="true">
            <path
              d="M3.5 7V3.5H7M11 3.5h3.5V7M14.5 11v3.5H11M7 14.5H3.5V11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{ui.zoomExpand}</span>
        </button>
      </div>

      {children}

      <dialog ref={dialogRef} className="zoomable-dialog" aria-label={title ?? ui.zoomExpand}>
        {open ? (
          <div className="zoomable-dialog-shell">
            <div className="zoomable-dialog-head">
              <strong className="zoomable-dialog-title">{title ?? ui.zoomExpand}</strong>
              <button
                type="button"
                className="zoomable-dialog-close"
                onClick={() => dialogRef.current?.close()}
              >
                {ui.zoomClose}
              </button>
            </div>
            <div className="zoomable-dialog-body">{children}</div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
