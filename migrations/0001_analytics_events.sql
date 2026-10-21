CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_id TEXT NOT NULL,
  day TEXT NOT NULL,
  type TEXT NOT NULL,
  session_id TEXT NOT NULL,
  path TEXT NOT NULL,
  title TEXT,
  referrer TEXT,
  ms INTEGER,
  ts INTEGER NOT NULL,
  ua TEXT
);

CREATE INDEX IF NOT EXISTS analytics_events_app_day ON analytics_events (app_id, day);
