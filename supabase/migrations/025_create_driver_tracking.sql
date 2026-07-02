-- Migration: 025_create_driver_tracking.sql
-- Purpose: Create tables for real-time driver tracking (trips and driver_locations)

-- 1. Create trips table
CREATE TABLE IF NOT EXISTS trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  driver_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL, -- Link to CRM/Lead
  status TEXT NOT NULL DEFAULT 'in_progress', -- 'in_progress', 'completed'
  started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  ended_at TIMESTAMPTZ,
  total_km DECIMAL(8,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Index for trips
CREATE INDEX IF NOT EXISTS idx_trips_driver_id ON trips(driver_id);
CREATE INDEX IF NOT EXISTS idx_trips_status ON trips(status);

-- 2. Create driver_locations table
CREATE TABLE IF NOT EXISTS driver_locations (
  id BIGSERIAL PRIMARY KEY,
  trip_id UUID NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  recorded_at TIMESTAMPTZ DEFAULT now()
);

-- Index for driver_locations
CREATE INDEX IF NOT EXISTS idx_driver_locations_trip_id ON driver_locations(trip_id);
CREATE INDEX IF NOT EXISTS idx_driver_locations_recorded_at ON driver_locations(recorded_at DESC);

-- 3. Enable RLS
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE driver_locations ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies for trips
-- Drivers can read their own trips, admins can read all
CREATE POLICY "Drivers can view own trips" ON trips
  FOR SELECT USING (
    auth.uid() = driver_id 
    OR (SELECT role FROM user_roles WHERE user_id = auth.uid()) = 'admin'
  );

-- Drivers can insert their own trips
CREATE POLICY "Drivers can insert own trips" ON trips
  FOR INSERT WITH CHECK (
    auth.uid() = driver_id
  );

-- Drivers can update their own trips (e.g., set status to completed)
CREATE POLICY "Drivers can update own trips" ON trips
  FOR UPDATE USING (
    auth.uid() = driver_id 
    OR (SELECT role FROM user_roles WHERE user_id = auth.uid()) = 'admin'
  );

-- 5. RLS Policies for driver_locations
-- Drivers can insert their own locations, admins can view all
CREATE POLICY "Drivers can insert own locations" ON driver_locations
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM trips 
      WHERE trips.id = trip_id AND trips.driver_id = auth.uid()
    )
  );

CREATE POLICY "Admins can view all locations" ON driver_locations
  FOR SELECT USING (
    (SELECT role FROM user_roles WHERE user_id = auth.uid()) = 'admin'
  );

CREATE POLICY "Drivers can view own locations" ON driver_locations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM trips 
      WHERE trips.id = trip_id AND trips.driver_id = auth.uid()
    )
  );

-- 6. Enable Realtime for driver_locations
-- (This allows the dashboard to subscribe to inserts)
ALTER PUBLICATION supabase_realtime ADD TABLE driver_locations;
ALTER PUBLICATION supabase_realtime ADD TABLE trips;
