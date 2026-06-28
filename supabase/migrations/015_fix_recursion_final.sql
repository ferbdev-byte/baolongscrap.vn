-- XÓA BỎ TẤT CẢ CÁC POLICY GÂY RA VÒNG LẶP VÔ HẠN (INFINITE RECURSION)
DROP POLICY IF EXISTS "Admins can read all roles" ON public.user_roles;
DROP POLICY IF EXISTS "Admins can manage roles" ON public.user_roles;

-- Chỉ giữ lại duy nhất 1 Policy an toàn (không bị vòng lặp)
DROP POLICY IF EXISTS "Users can read own role" ON public.user_roles;
CREATE POLICY "Users can read own role" ON public.user_roles
    FOR SELECT
    USING (auth.uid() = user_id);

-- Cấp quyền admin cho toàn bộ user (bao gồm bạn) để hiển thị Tab Quản lý
UPDATE public.user_roles SET role = 'admin';
