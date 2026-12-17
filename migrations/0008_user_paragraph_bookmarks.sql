CREATE TABLE IF NOT EXISTS user_paragraph_bookmarks (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  book_id TEXT NOT NULL,
  chapter_id TEXT NOT NULL,
  chapter_title TEXT NOT NULL DEFAULT '',
  paragraph_index INTEGER NOT NULL DEFAULT 0,
  excerpt TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_user_paragraph_bookmarks_user
  ON user_paragraph_bookmarks (user_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_user_paragraph_bookmarks_user_book
  ON user_paragraph_bookmarks (user_id, book_id, updated_at DESC);
