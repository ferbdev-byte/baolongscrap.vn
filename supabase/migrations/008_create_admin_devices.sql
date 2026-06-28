-- Migration: Create admin_devices table to store push tokens

CREATE TABLE IF NOT EXISTS public.admin_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    push_token TEXT NOT NULL,
    platform TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, push_token)
);

-- Enable RLS
ALTER TABLE public.admin_devices ENABLE ROW LEVEL SECURITY;

-- Policy: Admins can see all devices
CREATE POLICY "Admins can view all admin_devices" 
    ON public.admin_devices FOR SELECT 
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles 
            WHERE user_id = auth.uid() AND role IN ('admin', 'employee')
        )
    );

-- Policy: Users can only manage their own devices
CREATE POLICY "Users can manage their own devices" 
    ON public.admin_devices FOR ALL
    USING (user_id = auth.uid())
    WITH CHECK (user_id = auth.uid());


-- Add indexes for performance
CREATE INDEX IF NOT EXISTS admin_devices_user_id_idx ON public.admin_devices(user_id);
CREATE INDEX IF NOT EXISTS admin_devices_push_token_idx ON public.admin_devices(push_token);
