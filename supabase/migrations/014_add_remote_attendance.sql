-- Add missing overtime_hours column for checkout logic
ALTER TABLE public.attendance_logs
ADD COLUMN IF NOT EXISTS overtime_hours numeric DEFAULT 0;

-- Add new columns for remote/business trip attendance
ALTER TABLE public.attendance_logs
ADD COLUMN IF NOT EXISTS attendance_type text DEFAULT 'office',
ADD COLUMN IF NOT EXISTS location_note text,
ADD COLUMN IF NOT EXISTS latitude numeric,
ADD COLUMN IF NOT EXISTS longitude numeric;

-- Also let's set a default check constraint or just keep it simple
-- Ensure attendance_type is either 'office' or 'remote'
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 
        FROM pg_constraint 
        WHERE conname = 'valid_attendance_type'
    ) THEN
        ALTER TABLE public.attendance_logs
        ADD CONSTRAINT valid_attendance_type CHECK (attendance_type IN ('office', 'remote'));
    END IF;
END $$;
