-- 1. Create destruction_tracking table if not exists
CREATE TABLE IF NOT EXISTS public.destruction_tracking (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    tracking_code VARCHAR(50) UNIQUE NOT NULL,
    client_name VARCHAR(255) NOT NULL,
    service_type VARCHAR(100) NOT NULL DEFAULT 'Tiêu hủy giấy',
    status VARCHAR(50) NOT NULL DEFAULT 'received',
    video_url TEXT,
    certificate_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for destruction_tracking
ALTER TABLE public.destruction_tracking ENABLE ROW LEVEL SECURITY;

-- Allow public read access to tracking by tracking_code
CREATE POLICY "Allow public read access for tracking" ON public.destruction_tracking
    FOR SELECT USING (true);

-- Allow all operations for authenticated admin users
CREATE POLICY "Allow full access for authenticated admins" ON public.destruction_tracking
    FOR ALL USING (auth.role() = 'authenticated');

-- 2. Create admin_notifications table
CREATE TABLE IF NOT EXISTS public.admin_notifications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type VARCHAR(50) NOT NULL, -- 'contact', 'destruction', 'system'
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    related_id UUID, -- References contacts(id) or destruction_tracking(id)
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS for admin_notifications
ALTER TABLE public.admin_notifications ENABLE ROW LEVEL SECURITY;

-- Allow read/update for authenticated admins
CREATE POLICY "Allow read update for authenticated admins" ON public.admin_notifications
    FOR ALL USING (auth.role() = 'authenticated');

-- 3. Create Trigger Function to Auto-Insert Notifications
CREATE OR REPLACE FUNCTION public.handle_new_admin_notification()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_TABLE_NAME = 'contacts' THEN
        INSERT INTO public.admin_notifications (type, title, message, related_id)
        VALUES (
            'contact',
            COALESCE(NEW.service, 'Liên hệ mới'),
            NEW.name || ' (' || NEW.email || ')',
            NEW.id
        );
    ELSIF TG_TABLE_NAME = 'destruction_tracking' THEN
        INSERT INTO public.admin_notifications (type, title, message, related_id)
        VALUES (
            'destruction',
            'Mã tra cứu mới',
            'Khách hàng: ' || NEW.client_name || ' (' || NEW.tracking_code || ')',
            NEW.id
        );
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. Attach Triggers to Tables
DROP TRIGGER IF EXISTS on_contact_created ON public.contacts;
CREATE TRIGGER on_contact_created
    AFTER INSERT ON public.contacts
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_admin_notification();

DROP TRIGGER IF EXISTS on_tracking_created ON public.destruction_tracking;
CREATE TRIGGER on_tracking_created
    AFTER INSERT ON public.destruction_tracking
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_admin_notification();

-- 5. Enable Realtime for notifications
ALTER PUBLICATION supabase_realtime ADD TABLE public.admin_notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE public.destruction_tracking;
