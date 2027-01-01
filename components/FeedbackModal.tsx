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

const FEEDBACK_COPY: Record<
  Locale,
  {
    maxFilesErr: (max: number) => string;
    fileTooLargeErr: (name: string) => string;
    totalTooLargeErr: string;
    emptyErr: string;
    submitErr: string;
    networkErr: string;
    title: string;
    sub: string;
    closeAria: string;
    doneTitle: string;
    doneHint: string;
    sendAnother: string;
    doneBtn: string;
    messageLabel: string;
    messagePlaceholder: string;
    addImage: string;
    attachFile: string;
    uploadHint: (max: number) => string;
    removeAria: string;
    contactLabel: string;
    contactPlaceholder: string;
    cancel: string;
    submitting: string;
    submit: string;
  }
> = {
  zh: {
    maxFilesErr: (max) => `最多上传 ${max} 个附件`,
    fileTooLargeErr: (name) => `「${name}」超过 3 MB 限制`,
    totalTooLargeErr: "附件总大小不能超过 6 MB",
    emptyErr: "请填写反馈内容，或至少上传一张图片 / 一个文件",
    submitErr: "提交失败，请稍后重试",
    networkErr: "网络异常，请稍后重试",
    title: "意见反馈",
    sub: "欢迎反馈内容纠错、功能建议或阅读体验问题，支持粘贴截图与上传文件。",
    closeAria: "关闭",
    doneTitle: "已收到你的反馈",
    doneHint: "反馈仅作者在管理后台可见，不会公开展示。",
    sendAnother: "再发一条",
    doneBtn: "完成",
    messageLabel: "反馈内容",
    messagePlaceholder: "写下你的建议、发现的数据错误，或直接 Ctrl/Cmd+V 粘贴截图…",
    addImage: "上传图片",
    attachFile: "上传文件",
    uploadHint: (max) => `最多 ${max} 个，单个 ≤ 3 MB`,
    removeAria: "移除附件",
    contactLabel: "联系方式（选填）",
    contactPlaceholder: "邮箱或微信，方便需要时回复你",
    cancel: "取消",
    submitting: "提交中…",
    submit: "提交反馈",
  },
  en: {
    maxFilesErr: (max) => `Up to ${max} attachments allowed`,
    fileTooLargeErr: (name) => `"${name}" exceeds the 3 MB limit`,
    totalTooLargeErr: "Total attachments cannot exceed 6 MB",
    emptyErr: "Please write your feedback or attach at least one image or file",
    submitErr: "Submission failed, please try again",
    networkErr: "Network error, please try again",
    title: "Send Feedback",
    sub: "Share content corrections, ideas, or issues. Supports screenshots & file attachments.",
    closeAria: "Close",
    doneTitle: "Thank you for your feedback",
    doneHint: "Your note is private and only visible to the author.",
    sendAnother: "Send another",
    doneBtn: "Done",
    messageLabel: "Message",
    messagePlaceholder: "Describe your suggestion or issue, or paste a screenshot directly...",
    addImage: "Add Image",
    attachFile: "Attach File",
    uploadHint: (max) => `Max ${max} files, ≤ 3 MB each`,
    removeAria: "Remove attachment",
    contactLabel: "Contact (optional)",
    contactPlaceholder: "Email or handle if you'd like a reply",
    cancel: "Cancel",
    submitting: "Sending...",
    submit: "Submit",
  },
  ja: {
    maxFilesErr: (max) => `添付ファイルは最大 ${max} 件までです`,
    fileTooLargeErr: (name) => `「${name}」は 3 MB の上限を超えています`,
    totalTooLargeErr: "添付ファイルの合計サイズは 6 MB 以内にしてください",
    emptyErr: "内容を入力するか、画像・ファイルを1点以上添付してください",
    submitErr: "送信に失敗しました。しばらくしてからお試しください",
    networkErr: "ネットワークエラーが発生しました。もう一度お試しください",
    title: "フィードバック送信",
    sub: "数値の誤り、改善要望、閲覧時の不具合などをお知らせください。スクリーンショットの貼り付けやファイル添付にも対応しています。",
    closeAria: "閉じる",
    doneTitle: "フィードバックを受け付けました",
    doneHint: "お送りいただいた内容は運営者のみが確認し、公開されません。",
    sendAnother: "続けて送る",
    doneBtn: "完了",
    messageLabel: "内容",
    messagePlaceholder: "ご意見・データのご指摘を記入するか、Ctrl/Cmd+V でスクリーンショットを貼り付けてください…",
    addImage: "画像を追加",
    attachFile: "ファイルを添付",
    uploadHint: (max) => `最大 ${max} 件、各 3 MB 以下`,
    removeAria: "添付を削除",
    contactLabel: "連絡先（任意）",
    contactPlaceholder: "返信をご希望の場合はメールアドレスなどをご記入ください",
    cancel: "キャンセル",
    submitting: "送信中…",
    submit: "送信する",
  },
  ko: {
    maxFilesErr: (max) => `첨부 파일은 최대 ${max}개까지 가능합니다`,
    fileTooLargeErr: (name) => `"${name}" 파일이 3 MB 제한을 초과했습니다`,
    totalTooLargeErr: "첨부 파일 총 용량은 6 MB를 초과할 수 없습니다",
    emptyErr: "피드백 내용을 입력하거나 이미지·파일을 1개 이상 첨부해 주세요",
    submitErr: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요",
    networkErr: "네트워크 오류가 발생했습니다. 다시 시도해 주세요",
    title: "피드백 보내기",
    sub: "데이터 오류 제보, 기능 제안, 읽기 불편 사항을 알려주세요. 스크린샷 붙여넣기와 파일 첨부를 지원합니다.",
    closeAria: "닫기",
    doneTitle: "피드백이 접수되었습니다",
    doneHint: "보내주신 내용은 운영자만 확인할 수 있으며 외부에 공개되지 않습니다.",
    sendAnother: "하나 더 보내기",
    doneBtn: "완료",
    messageLabel: "피드백 내용",
    messagePlaceholder: "제안 사항이나 데이터 오류를 작성하거나 Ctrl/Cmd+V로 스크린샷을 붙여넣으세요…",
    addImage: "이미지 추가",
    attachFile: "파일 첨부",
    uploadHint: (max) => `최대 ${max}개, 파일당 ≤ 3 MB`,
    removeAria: "첨부 삭제",
    contactLabel: "연락처 (선택)",
    contactPlaceholder: "답변을 원하시면 이메일 등을 남겨주세요",
    cancel: "취소",
    submitting: "전송 중…",
    submit: "피드백 보내기",
  },
};

export function FeedbackModal({
  open,
  locale,
  onClose,
}: {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}) {
  const copy = FEEDBACK_COPY[locale];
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
        setError(copy.maxFilesErr(MAX_FILES));
        break;
      }
      if (file.size <= 0) continue;
      if (file.size > MAX_FILE_BYTES) {
        setError(copy.fileTooLargeErr(file.name));
        continue;
      }
      if (totalBytes + file.size > MAX_TOTAL_BYTES) {
        setError(copy.totalTooLargeErr);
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
      setError(copy.emptyErr);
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
        setError(json?.error || copy.submitErr);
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
      setError(copy.networkErr);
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
              {copy.title}
            </h2>
            <p className="feedback-modal-sub">{copy.sub}</p>
          </div>
          <button
            type="button"
            className="settings-close"
            aria-label={copy.closeAria}
            onClick={resetAndClose}
            disabled={submitting}
          >
            ×
          </button>
        </div>

        {done ? (
          <div className="feedback-done">
            <div className="feedback-done-icon" aria-hidden="true">✓</div>
            <p className="feedback-done-title">{copy.doneTitle}</p>
            <p className="feedback-done-hint">{copy.doneHint}</p>
            <div className="feedback-actions">
              <button
                type="button"
                className="feedback-btn-secondary"
                onClick={() => setDone(false)}
              >
                {copy.sendAnother}
              </button>
              <button
                type="button"
                className="feedback-btn-primary"
                onClick={resetAndClose}
              >
                {copy.doneBtn}
              </button>
            </div>
          </div>
        ) : (
          <form className="feedback-form" onSubmit={onSubmit}>
            <label className="feedback-field">
              <span className="feedback-label">
                {copy.messageLabel}
                <span className="feedback-count">{body.length}/2000</span>
              </span>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                maxLength={2000}
                rows={4}
                placeholder={copy.messagePlaceholder}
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
                <span>{copy.addImage}</span>
              </button>
              <button
                type="button"
                className="feedback-upload-btn"
                disabled={submitting || staged.length >= MAX_FILES}
                onClick={() => fileInputRef.current?.click()}
              >
                <span aria-hidden="true">📎</span>
                <span>{copy.attachFile}</span>
              </button>
              <span className="feedback-upload-hint">{copy.uploadHint(MAX_FILES)}</span>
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
                      aria-label={copy.removeAria}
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
              <span className="feedback-label">{copy.contactLabel}</span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                maxLength={120}
                placeholder={copy.contactPlaceholder}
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
                {copy.cancel}
              </button>
              <button
                type="submit"
                className="feedback-btn-primary"
                disabled={submitting}
              >
                {submitting ? copy.submitting : copy.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
