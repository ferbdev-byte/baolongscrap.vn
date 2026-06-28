-- Sửa lỗi Type Mismatch (42804) cho hàm get_admin_attendance_logs
DROP FUNCTION IF EXISTS get_admin_attendance_logs();

CREATE OR REPLACE FUNCTION get_admin_attendance_logs()
RETURNS TABLE (
    id uuid,
    user_email varchar,
    check_in_time timestamptz,
    check_out_time timestamptz,
    overtime_hours numeric,
    ip_address text,
    device_info text
) AS $$
DECLARE
    caller_uid uuid;
    is_admin boolean;
BEGIN
    caller_uid := auth.uid();
    
    SELECT EXISTS (
        SELECT 1 FROM public.user_roles 
        WHERE user_id = caller_uid AND role = 'admin'::public.app_role
    ) INTO is_admin;

    IF NOT is_admin THEN
        RAISE EXCEPTION 'Access denied. Must be an admin.';
    END IF;

    RETURN QUERY
    SELECT 
        a.id,
        u.email::varchar AS user_email,
        a.check_in_time,
        a.check_out_time,
        a.overtime_hours,
        a.ip_address,
        a.device_info
    FROM public.attendance_logs a
    LEFT JOIN auth.users u ON a.user_id = u.id
    ORDER BY a.check_in_time DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth;
