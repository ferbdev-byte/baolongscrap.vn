-- Thêm cột giờ làm việc chuẩn vào company_settings
ALTER TABLE public.company_settings 
ADD COLUMN IF NOT EXISTS standard_checkin_time time DEFAULT '07:30:00',
ADD COLUMN IF NOT EXISTS standard_checkout_time time DEFAULT '17:30:00';

-- Thêm cột số giờ tăng ca vào attendance_logs
ALTER TABLE public.attendance_logs 
ADD COLUMN IF NOT EXISTS overtime_hours numeric(5,2) DEFAULT 0;
