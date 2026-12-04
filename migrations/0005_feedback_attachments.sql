ALTER TABLE feedback_items ADD COLUMN page_path TEXT;
ALTER TABLE feedback_items ADD COLUMN contact TEXT;

CREATE TABLE IF NOT EXISTS feedback_attachments (
  id TEXT PRIMARY KEY,
  feedback_id TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  kind TEXT NOT NULL DEFAULT 'file',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_feedback_attachments_feedback_id
  ON feedback_attachments (feedback_id);

CREATE TABLE IF NOT EXISTS feedback_attachment_chunks (
  attachment_id TEXT NOT NULL,
  chunk_index INTEGER NOT NULL,
  data_base64 TEXT NOT NULL,
  PRIMARY KEY (attachment_id, chunk_index)
);
