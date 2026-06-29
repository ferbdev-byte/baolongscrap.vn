-- Add check_out_photo_url column to attendance_logs
ALTER TABLE public.attendance_logs
ADD COLUMN IF NOT EXISTS check_out_photo_url text;

-- Create location_waypoints table
CREATE TABLE IF NOT EXISTS public.location_waypoints (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  photo_url text,
  latitude double precision,
  longitude double precision,
  location_note text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Turn on RLS for location_waypoints
ALTER TABLE public.location_waypoints ENABLE ROW LEVEL SECURITY;

-- Policies for location_waypoints
CREATE POLICY "Users can view their own waypoints"
  ON public.location_waypoints FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all waypoints"
  ON public.location_waypoints FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin')
    OR
    auth.uid() IN ('199b2473-1d81-4721-8696-8c9cb48cae4e'::uuid, '3b94d735-6570-4608-921b-54937ec151be'::uuid)
  );

CREATE POLICY "Users can insert their own waypoints"
  ON public.location_waypoints FOR INSERT
  WITH CHECK (auth.uid() = user_id);
