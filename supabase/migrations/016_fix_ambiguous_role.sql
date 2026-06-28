-- Lấy danh sách nhân viên cho Admin (Fix lỗi Ambiguous Column)
CREATE OR REPLACE FUNCTION get_admin_users_list()
RETURNS TABLE (
    id uuid,
    email varchar,
    role public.app_role,
    created_at timestamptz
) AS $$
BEGIN
    -- Kiểm tra quyền admin
    IF NOT EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin') THEN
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
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Hàm cập nhật quyền
CREATE OR REPLACE FUNCTION update_user_role(target_user_id uuid, new_role text)
RETURNS boolean AS $$
BEGIN
    -- Kiểm tra người gọi có phải Admin không
    IF NOT EXISTS (SELECT 1 FROM public.user_roles ur WHERE ur.user_id = auth.uid() AND ur.role = 'admin') THEN
        RAISE EXCEPTION 'Access denied. Must be an admin.';
    END IF;

    -- Không cho phép tự đổi quyền của chính mình để tránh mất quyền admin duy nhất
    IF auth.uid() = target_user_id THEN
        RAISE EXCEPTION 'Bạn không thể tự đổi quyền của chính mình.';
    END IF;

    UPDATE public.user_roles 
    SET role = new_role::public.app_role, updated_at = now()
    WHERE user_id = target_user_id;

    RETURN true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
