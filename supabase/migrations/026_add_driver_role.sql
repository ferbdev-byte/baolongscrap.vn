-- Migration: 026_add_driver_role.sql
-- Purpose: Add 'driver' value to the app_role ENUM type
-- Note: ALTER TYPE ADD VALUE cannot run inside a transaction block.
--       If you get an error on Supabase, run this line ALONE in the SQL Editor.

ALTER TYPE app_role ADD VALUE IF NOT EXISTS 'driver';

-- After running the above, you can then run 027_upgrade_driver_locations.sql
