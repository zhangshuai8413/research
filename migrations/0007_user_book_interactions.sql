CREATE TABLE IF NOT EXISTS user_book_favorites (
  user_id TEXT NOT NULL,
  book_id TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, book_id)
);

CREATE INDEX IF NOT EXISTS idx_user_book_favorites_user_created
  ON user_book_favorites (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS user_book_history (
  user_id TEXT NOT NULL,
  book_id TEXT NOT NULL,
  last_chapter_id TEXT,
  chapter_index INTEGER NOT NULL DEFAULT 0,
  total_chapters INTEGER NOT NULL DEFAULT 0,
  visit_count INTEGER NOT NULL DEFAULT 1,
  last_viewed_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, book_id)
);

CREATE INDEX IF NOT EXISTS idx_user_book_history_user_viewed
  ON user_book_history (user_id, last_viewed_at DESC);

CREATE TABLE IF NOT EXISTS user_book_reactions (
  user_id TEXT NOT NULL,
  book_id TEXT NOT NULL,
  reaction TEXT NOT NULL CHECK (reaction IN ('like', 'dislike')),
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (user_id, book_id)
);

CREATE INDEX IF NOT EXISTS idx_user_book_reactions_book
  ON user_book_reactions (book_id, reaction);
