-- Add photo_url column to attendance_logs
ALTER TABLE public.attendance_logs
ADD COLUMN IF NOT EXISTS photo_url text;

-- Create storage bucket for attendance proofs if it doesn't exist
INSERT INTO storage.buckets (id, name, public)
VALUES ('attendance_proofs', 'attendance_proofs', true)
ON CONFLICT (id) DO NOTHING;

-- Set up RLS policies for the storage bucket
-- Enable RLS on storage.objects if not already enabled (usually enabled by default in Supabase)

-- Policy for users to insert their own proofs
DROP POLICY IF EXISTS "Users can upload their own attendance proofs" ON storage.objects;
CREATE POLICY "Users can upload their own attendance proofs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'attendance_proofs'
);

-- Policy for everyone (or just authenticated users) to read proofs
DROP POLICY IF EXISTS "Authenticated users can read attendance proofs" ON storage.objects;
CREATE POLICY "Authenticated users can read attendance proofs"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'attendance_proofs'
);

-- Policy to allow admins to delete/manage if needed
DROP POLICY IF EXISTS "Admins can delete attendance proofs" ON storage.objects;
CREATE POLICY "Admins can delete attendance proofs"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'attendance_proofs'
  AND (
    auth.uid() IN ('199b2473-1d81-4721-8696-8c9cb48cae4e'::uuid, '3b94d735-6570-4608-921b-54937ec151be'::uuid)
    OR EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin')
  )
);
