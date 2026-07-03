-- Migration: 027_upgrade_driver_locations.sql
-- Purpose: Add smart-interval tracking columns to driver_locations
-- Note: These columns may already exist if added manually via Table Editor

-- 1. Add speed, accuracy, is_moving columns (idempotent)
ALTER TABLE driver_locations
  ADD COLUMN IF NOT EXISTS speed_kmh   DECIMAL(6, 2)  DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS accuracy_m  INT            DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS is_moving   BOOLEAN        DEFAULT false;

-- 2. Add index on is_moving for analytics queries (e.g. "khi nào xe chạy?")
CREATE INDEX IF NOT EXISTS idx_driver_locations_is_moving
  ON driver_locations(trip_id, is_moving, recorded_at DESC);

-- 3. Ensure trips table has ended_at (idempotent — already in 025, but safe)
ALTER TABLE trips
  ADD COLUMN IF NOT EXISTS ended_at TIMESTAMPTZ DEFAULT NULL;

-- 4. Ensure Realtime is still enabled (idempotent — safe to re-run)
DO $$
BEGIN
  -- driver_locations
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'driver_locations'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE driver_locations;
  END IF;

  -- trips
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND tablename = 'trips'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE trips;
  END IF;
END $$;

-- 5. Grant service_role full access (for background task upserts)
GRANT SELECT, INSERT, UPDATE ON driver_locations TO service_role;
GRANT SELECT, UPDATE ON trips TO service_role;
