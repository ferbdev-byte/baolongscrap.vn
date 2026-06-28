-- Create company settings table for storing allowed IPs
CREATE TABLE IF NOT EXISTS public.company_settings (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    office_ips text[] DEFAULT '{}'::text[],
    created_at timestamptz DEFAULT now(),
    updated_at timestamptz DEFAULT now()
);

-- Create attendance logs table
CREATE TABLE IF NOT EXISTS public.attendance_logs (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    check_in_time timestamptz DEFAULT now(),
    check_out_time timestamptz,
    status text DEFAULT 'on_time',
    ip_address text,
    device_info text,
    created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance_logs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to avoid "already exists" error when re-running
DROP POLICY IF EXISTS "Admins can manage company_settings" ON public.company_settings;
DROP POLICY IF EXISTS "Authenticated users can read company_settings" ON public.company_settings;
DROP POLICY IF EXISTS "Users can manage their own attendance" ON public.attendance_logs;
DROP POLICY IF EXISTS "Admins can view all attendance_logs" ON public.attendance_logs;

-- RLS for company_settings
CREATE POLICY "Admins can manage company_settings" 
    ON public.company_settings FOR ALL 
    USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can read company_settings" 
    ON public.company_settings FOR SELECT 
    USING (auth.uid() IS NOT NULL);

-- RLS for attendance_logs
CREATE POLICY "Users can manage their own attendance" 
    ON public.attendance_logs FOR ALL 
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all attendance_logs" 
    ON public.attendance_logs FOR SELECT 
    USING (auth.uid() IS NOT NULL);

-- Clear old settings (if any) and insert a fresh default settings row with current IP for testing
DELETE FROM public.company_settings;
INSERT INTO public.company_settings (office_ips) 
VALUES (ARRAY['14.191.81.121']);
