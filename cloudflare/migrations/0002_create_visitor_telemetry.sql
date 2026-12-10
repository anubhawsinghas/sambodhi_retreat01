-- Migration: 0002_create_visitor_telemetry
-- Stores anonymized cookie consent preferences and site optimization telemetry in Cloudflare D1

CREATE TABLE IF NOT EXISTS visitor_consent_events (
  id TEXT PRIMARY KEY,
  consent_choice TEXT NOT NULL CHECK (consent_choice IN ('all', 'essential', 'custom')),
  analytics_enabled INTEGER NOT NULL DEFAULT 0,
  personalization_enabled INTEGER NOT NULL DEFAULT 0,
  preferred_property TEXT,
  device_type TEXT,
  viewport_width INTEGER,
  connection_type TEXT,
  reduced_motion INTEGER NOT NULL DEFAULT 0,
  timezone TEXT,
  landing_path TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_consent_created
  ON visitor_consent_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_consent_choice
  ON visitor_consent_events (consent_choice);
