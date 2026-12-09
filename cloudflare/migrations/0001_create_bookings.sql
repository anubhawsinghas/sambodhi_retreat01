-- Migration: 0001_create_bookings
-- Creates the bookings table in Cloudflare D1 for Sambodhi Retreat (Bodhgaya & Dhanbad)

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  reference_code TEXT NOT NULL UNIQUE,
  property TEXT NOT NULL CHECK (property IN ('bodhgaya', 'dhanbad')),
  stay_type TEXT NOT NULL CHECK (stay_type IN ('rooms', 'venues')),
  selection_name TEXT NOT NULL,
  check_in TEXT,
  check_out TEXT,
  guests TEXT NOT NULL,
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bookings_property_created
  ON bookings (property, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_bookings_email
  ON bookings (guest_email);
