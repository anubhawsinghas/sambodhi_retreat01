-- Migration: 0004_create_enquiries
-- Stores contact and homepage enquiries in Cloudflare D1 for Sambodhi Retreat

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL CHECK (source IN ('contact', 'home')),
  property TEXT NOT NULL CHECK (property IN ('bodhgaya', 'dhanbad')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created
  ON enquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_enquiries_property
  ON enquiries (property, created_at DESC);
