CREATE TABLE IF NOT EXISTS email_subscribers (
  email TEXT PRIMARY KEY,
  locale TEXT NOT NULL DEFAULT 'zh',
  source_book_id TEXT,
  user_id TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_email_subscribers_status_created
  ON email_subscribers (status, created_at DESC);
