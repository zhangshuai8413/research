ALTER TABLE analytics_events ADD COLUMN visitor_id TEXT;
ALTER TABLE analytics_events ADD COLUMN ip_hash TEXT;
ALTER TABLE analytics_events ADD COLUMN event_name TEXT;
ALTER TABLE analytics_events ADD COLUMN meta TEXT;

CREATE INDEX IF NOT EXISTS idx_events_app_day_type
  ON analytics_events (app_id, day, type);

CREATE TABLE IF NOT EXISTS feedback_items (
  id TEXT PRIMARY KEY,
  app_id TEXT NOT NULL DEFAULT 'research',
  created_at TEXT NOT NULL,
  locale TEXT NOT NULL,
  book_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'question',
  body TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  env TEXT NOT NULL DEFAULT 'production',
  ip TEXT,
  location TEXT,
  session_id TEXT,
  visitor_id TEXT
);

CREATE INDEX IF NOT EXISTS idx_feedback_created
  ON feedback_items (created_at DESC);
