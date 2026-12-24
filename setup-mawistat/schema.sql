CREATE TABLE IF NOT EXISTS store_ranks (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COLLATE NOCASE,
  rank TEXT,
  updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS store_ranks_name ON store_ranks(name);
