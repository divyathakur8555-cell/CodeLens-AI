CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(180) NOT NULL,
  language VARCHAR(40) NOT NULL,
  source_code TEXT NOT NULL,
  review_type VARCHAR(30) NOT NULL DEFAULT 'snippet',
  overall_score INTEGER CHECK (overall_score BETWEEN 0 AND 100),
  summary TEXT,
  static_findings JSONB NOT NULL DEFAULT '[]'::jsonb,
  ai_findings JSONB NOT NULL DEFAULT '[]'::jsonb,
  metrics JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS reviews_user_created_idx
ON reviews(user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS reviews_user_language_idx
ON reviews(user_id, language);