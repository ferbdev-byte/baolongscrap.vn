-- Tối ưu hóa hiệu năng cho hàm lấy log chấm công
-- Giới hạn số lượng bản ghi trả về để tránh quá tải RAM và Network

CREATE OR REPLACE FUNCTION get_admin_attendance_logs()
RETURNS TABLE (
    id uuid,
    user_email varchar,
    check_in_time timestamptz,
    check_out_time timestamptz,
    overtime_hours numeric,
    ip_address varchar,
    device_info varchar
) AS $$
BEGIN
    -- Kiểm tra quyền admin
    IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin') THEN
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
    ORDER BY a.check_in_time DESC
    LIMIT 1000; -- Tối ưu hóa: Chỉ lấy 1000 bản ghi mới nhất
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
