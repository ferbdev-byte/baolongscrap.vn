-- Migration: 028_fix_user_roles_recursion.sql
-- Purpose: Fix infinite recursion caused by 021 migration

DROP POLICY IF EXISTS "Admins can read all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;
DROP POLICY IF EXISTS "Users can read own role" ON public.user_roles;

-- Create a secure way to check role without triggering RLS recursion
CREATE OR REPLACE FUNCTION auth_user_role()
RETURNS text AS $$
DECLARE
  role_name text;
BEGIN
  SELECT role INTO role_name FROM public.user_roles WHERE user_id = auth.uid();
  RETURN role_name;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. Read Policy
CREATE POLICY "Users can read roles" ON public.user_roles
  FOR SELECT
  USING (
    auth.uid() = user_id 
    OR auth_user_role() = 'admin'
  );

-- 2. Insert Policy (Admin only)
CREATE POLICY "Admins can insert roles" ON public.user_roles
  FOR INSERT
  WITH CHECK (auth_user_role() = 'admin');

-- 3. Update Policy (Admin only)
CREATE POLICY "Admins can update roles" ON public.user_roles
  FOR UPDATE
  USING (auth_user_role() = 'admin');

-- 4. Delete Policy (Admin only)
CREATE POLICY "Admins can delete roles" ON public.user_roles
  FOR DELETE
  USING (auth_user_role() = 'admin');

-- Update trips and locations policies to use the new function to prevent any recursion anywhere!

DROP POLICY IF EXISTS "Drivers can view own trips" ON trips;
CREATE POLICY "Drivers can view own trips" ON trips
  FOR SELECT USING (
    auth.uid() = driver_id 
    OR auth_user_role() = 'admin'
  );

DROP POLICY IF EXISTS "Drivers can update own trips" ON trips;
CREATE POLICY "Drivers can update own trips" ON trips
  FOR UPDATE USING (
    auth.uid() = driver_id 
    OR auth_user_role() = 'admin'
  );

DROP POLICY IF EXISTS "Admins can view all locations" ON driver_locations;
CREATE POLICY "Admins can view all locations" ON driver_locations
  FOR SELECT USING (
    auth_user_role() = 'admin'
  );
