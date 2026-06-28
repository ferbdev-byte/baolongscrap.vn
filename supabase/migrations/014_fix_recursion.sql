-- Xóa policy gây ra vòng lặp vô hạn (infinite recursion)
DROP POLICY IF EXISTS "Admins can manage user_roles" ON public.user_roles;

-- Đảm bảo policy đọc quyền của chính mình vẫn hoạt động
DROP POLICY IF EXISTS "Users can read own role" ON public.user_roles;
CREATE POLICY "Users can read own role" ON public.user_roles
    FOR SELECT
    USING (auth.uid() = user_id);

-- Cấp lại quyền admin cho mọi user hiện tại (trong trường hợp lệnh đợt trước bị fail do vòng lặp)
UPDATE public.user_roles SET role = 'admin';
