-- Sửa lỗi Ambiguous Column (42702) cho get_admin_users_list và update_user_role
-- 1. Lấy danh sách nhân viên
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
    
    -- Thêm bí danh "ur" để tránh nhầm lẫn giữa tham số "role" trả về và cột "role" trong bảng
    SELECT EXISTS (
        SELECT 1 FROM public.user_roles ur
        WHERE ur.user_id = caller_uid AND ur.role = 'admin'::public.app_role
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

-- 2. Cập nhật quyền nhân viên
CREATE OR REPLACE FUNCTION update_user_role(target_user_id uuid, new_role text)
RETURNS boolean AS $$
DECLARE
    caller_uid uuid;
    is_admin boolean;
BEGIN
    caller_uid := auth.uid();
    
    SELECT EXISTS (
        SELECT 1 FROM public.user_roles ur
        WHERE ur.user_id = caller_uid AND ur.role = 'admin'::public.app_role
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
