"use client";

import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { getSessionId, getVisitorId, trackEvent } from "@/lib/analytics/client";
import type { Locale } from "@/lib/types";

const MAX_FILES = 3;
const MAX_FILE_BYTES = 3 * 1024 * 1024;
const MAX_TOTAL_BYTES = 6 * 1024 * 1024;

type StagedFile = {
  id: string;
  file: File;
  kind: "image" | "file";
  previewUrl?: string;
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FeedbackModal({
  open,
  locale,
  onClose,
}: {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}) {
  const isZh = locale === "zh";
  const [mounted, setMounted] = useState(false);
  const [body, setBody] = useState("");
  const [contact, setContact] = useState("");
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stagedRef = useRef<StagedFile[]>([]);

  useEffect(() => {
    stagedRef.current = staged;
  }, [staged]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !submitting) {
        onClose();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, submitting, onClose]);

  useEffect(() => {
    return () => {
      for (const item of stagedRef.current) {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      }
    };
  }, []);

  function addFiles(incoming: FileList | File[], forceKind?: "image" | "file") {
    setError("");
    const list = Array.from(incoming);
    if (!list.length) return;

    const next: StagedFile[] = [...staged];
    let totalBytes = next.reduce((acc, item) => acc + item.file.size, 0);

    for (const file of list) {
      if (next.length >= MAX_FILES) {
        setError(isZh ? `最多上传 ${MAX_FILES} 个附件` : `Up to ${MAX_FILES} attachments allowed`);
        break;
      }
      if (file.size <= 0) continue;
      if (file.size > MAX_FILE_BYTES) {
        setError(
          isZh
            ? `「${file.name}」超过 3 MB 限制`
            : `"${file.name}" exceeds the 3 MB limit`,
        );
        continue;
      }
      if (totalBytes + file.size > MAX_TOTAL_BYTES) {
        setError(isZh ? "附件总大小不能超过 6 MB" : "Total attachments cannot exceed 6 MB");
        break;
      }

      const isImage =
        forceKind === "image" ||
        /^image\/(png|jpeg|webp|gif)$/i.test(file.type) ||
        /\.(png|jpe?g|webp|gif)$/i.test(file.name);

      totalBytes += file.size;
      next.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        kind: isImage ? "image" : "file",
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
      });
    }

    setStaged(next);
  }

  function removeFile(id: string) {
    setStaged((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  }

  function handlePaste(event: ClipboardEvent<HTMLDivElement>) {
    const items = event.clipboardData?.items;
    if (!items) return;
    const pastedImages: File[] = [];
    for (const item of Array.from(items)) {
      if (item.kind === "file" && item.type.startsWith("image/")) {
        const f = item.getAsFile();
        if (f) pastedImages.push(f);
      }
    }
    if (pastedImages.length) {
      addFiles(pastedImages, "image");
    }
  }

  function resetAndClose() {
    for (const item of staged) {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    }
    setStaged([]);
    setBody("");
    setContact("");
    setError("");
    setDone(false);
    onClose();
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = body.trim();
    if (!trimmed && staged.length === 0) {
      setError(
        isZh
          ? "请填写反馈内容，或至少上传一张图片 / 一个文件"
          : "Please write your feedback or attach at least one image or file",
      );
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      const form = new FormData();
      form.append("body", trimmed);
      form.append("contact", contact.trim());
      form.append("locale", locale);
      form.append("pagePath", typeof window !== "undefined" ? window.location.pathname : "");
      form.append("sessionId", getSessionId());
      form.append("visitorId", getVisitorId());
      for (const item of staged) {
        form.append("files", item.file, item.file.name);
      }

      const res = await fetch("/api/feedback", {
        method: "POST",
        body: form,
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setError(json?.error || (isZh ? "提交失败，请稍后重试" : "Submission failed, please try again"));
        return;
      }

      trackEvent("feedback_submit", {
        kind: "settings_feedback",
        attachments: staged.length,
      });
      setDone(true);
      for (const item of staged) {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      }
      setStaged([]);
      setBody("");
      setContact("");
    } catch {
      setError(isZh ? "网络异常，请稍后重试" : "Network error, please try again");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open || !mounted) return null;

  return createPortal(
    <div
      className="feedback-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) {
          onClose();
        }
      }}
      onPaste={handlePaste}
    >
      <div
        className="feedback-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="feedback-modal-title"
      >
        <div className="feedback-modal-head">
          <div>
            <h2 id="feedback-modal-title" className="feedback-modal-title">
              {isZh ? "意见反馈" : "Send Feedback"}
            </h2>
            <p className="feedback-modal-sub">
              {isZh
                ? "欢迎反馈内容纠错、功能建议或阅读体验问题，支持粘贴截图与上传文件。"
                : "Share content corrections, ideas, or issues. Supports screenshots & file attachments."}
            </p>
          </div>
          <button
            type="button"
            className="settings-close"
            aria-label={isZh ? "关闭" : "Close"}
            onClick={resetAndClose}
            disabled={submitting}
          >
            ×
          </button>
        </div>

        {done ? (
          <div className="feedback-done">
            <div className="feedback-done-icon" aria-hidden="true">✓</div>
            <p className="feedback-done-title">
              {isZh ? "已收到你的反馈" : "Thank you for your feedback"}
            </p>
            <p className="feedback-done-hint">
              {isZh
                ? "反馈仅作者在管理后台可见，不会公开展示。"
                : "Your note is private and only visible to the author."}
            </p>
            <div className="feedback-actions">
              <button
                type="button"
                className="feedback-btn-secondary"
                onClick={() => setDone(false)}
              >
                {isZh ? "再发一条" : "Send another"}
              </button>
              <button
                type="button"
                className="feedback-btn-primary"
                onClick={resetAndClose}
              >
                {isZh ? "完成" : "Done"}
              </button>
            </div>
          </div>
        ) : (
          <form className="feedback-form" onSubmit={onSubmit}>
            <label className="feedback-field">
              <span className="feedback-label">
                {isZh ? "反馈内容" : "Message"}
                <span className="feedback-count">{body.length}/2000</span>
              </span>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                maxLength={2000}
                rows={4}
                placeholder={
                  isZh
                    ? "写下你的建议、发现的数据错误，或直接 Ctrl/Cmd+V 粘贴截图…"
                    : "Describe your suggestion or issue, or paste a screenshot directly..."
                }
                disabled={submitting}
              />
            </label>

            <div className="feedback-upload-bar">
              <input
                ref={imageInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                multiple
                hidden
                onChange={(e) => {
                  if (e.target.files) addFiles(e.target.files, "image");
                  e.target.value = "";
                }}
              />
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.txt,.md,.csv,.json,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip"
                multiple
                hidden
                onChange={(e) => {
                  if (e.target.files) addFiles(e.target.files, "file");
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                className="feedback-upload-btn"
                disabled={submitting || staged.length >= MAX_FILES}
                onClick={() => imageInputRef.current?.click()}
              >
                <span aria-hidden="true">🖼</span>
                <span>{isZh ? "上传图片" : "Add Image"}</span>
              </button>
              <button
                type="button"
                className="feedback-upload-btn"
                disabled={submitting || staged.length >= MAX_FILES}
                onClick={() => fileInputRef.current?.click()}
              >
                <span aria-hidden="true">📎</span>
                <span>{isZh ? "上传文件" : "Attach File"}</span>
              </button>
              <span className="feedback-upload-hint">
                {isZh
                  ? `最多 ${MAX_FILES} 个，单个 ≤ 3 MB`
                  : `Max ${MAX_FILES} files, ≤ 3 MB each`}
              </span>
            </div>

            {staged.length > 0 ? (
              <div className="feedback-staged-list">
                {staged.map((item) => (
                  <div key={item.id} className="feedback-staged-item">
                    {item.kind === "image" && item.previewUrl ? (
                      <img
                        src={item.previewUrl}
                        alt={item.file.name}
                        className="feedback-staged-thumb"
                      />
                    ) : (
                      <span className="feedback-staged-icon" aria-hidden="true">
                        📄
                      </span>
                    )}
                    <div className="feedback-staged-meta">
                      <span className="feedback-staged-name" title={item.file.name}>
                        {item.file.name}
                      </span>
                      <span className="feedback-staged-size">{formatBytes(item.file.size)}</span>
                    </div>
                    <button
                      type="button"
                      className="feedback-staged-remove"
                      aria-label={isZh ? "移除附件" : "Remove attachment"}
                      onClick={() => removeFile(item.id)}
                      disabled={submitting}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : null}

            <label className="feedback-field">
              <span className="feedback-label">
                {isZh ? "联系方式（选填）" : "Contact (optional)"}
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                maxLength={120}
                placeholder={isZh ? "邮箱或微信，方便需要时回复你" : "Email or handle if you'd like a reply"}
                disabled={submitting}
              />
            </label>

            {error ? <p className="feedback-error">{error}</p> : null}

            <div className="feedback-actions">
              <button
                type="button"
                className="feedback-btn-secondary"
                onClick={resetAndClose}
                disabled={submitting}
              >
                {isZh ? "取消" : "Cancel"}
              </button>
              <button
                type="submit"
                className="feedback-btn-primary"
                disabled={submitting}
              >
                {submitting
                  ? isZh
                    ? "提交中…"
                    : "Sending..."
                  : isZh
                    ? "提交反馈"
                    : "Submit"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
