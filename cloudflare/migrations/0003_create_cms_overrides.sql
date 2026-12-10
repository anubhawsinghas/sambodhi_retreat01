-- Migration: 0003_create_cms_overrides
-- Stores admin-edited overrides for properties, rooms, dining venues, menu items, and blog posts

CREATE TABLE IF NOT EXISTS cms_overrides (
  key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
