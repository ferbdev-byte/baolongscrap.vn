-- File tổng hợp: Sửa lỗi truy cập (Access Denied) bằng cách cấu hình chuẩn SECURITY DEFINER
-- 1. Lấy danh sách chấm công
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
DECLARE
    caller_uid uuid;
    is_admin boolean;
BEGIN
    -- Lấy ID của user đang gọi hàm
    caller_uid := auth.uid();
    
    -- Kiểm tra quyền admin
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

-- 2. Lấy danh sách nhân viên
CREATE OR REPLACE FUNCTION get_admin_users_list()
RETURNS TABLE (
    id uuid,
    email varchar,
    role public.app_role,
    created_at timestamptz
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
        u.id,
        u.email::varchar AS email,
        r.role,
        u.created_at
    FROM auth.users u
    JOIN public.user_roles r ON u.id = r.user_id
    ORDER BY u.created_at DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth;

-- 3. Cập nhật quyền nhân viên
CREATE OR REPLACE FUNCTION update_user_role(target_user_id uuid, new_role text)
RETURNS boolean AS $$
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

    IF caller_uid = target_user_id THEN
        RAISE EXCEPTION 'Bạn không thể tự đổi quyền của chính mình.';
    END IF;

    UPDATE public.user_roles 
    SET role = new_role::public.app_role, updated_at = now()
    WHERE user_id = target_user_id;

    RETURN true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, auth;
