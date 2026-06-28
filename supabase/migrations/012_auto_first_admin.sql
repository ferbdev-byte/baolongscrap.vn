-- Cập nhật hàm trigger tạo user để người đầu tiên auto thành Admin
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
DECLARE
  user_count INT;
BEGIN
  -- Đếm số lượng user đang có
  SELECT count(*) INTO user_count FROM auth.users;
  
  -- Nếu là user đầu tiên (tức count = 1 vì user này vừa được insert vào bảng auth.users)
  IF user_count = 1 THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new.id, 'admin');
  ELSE
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new.id, 'employee');
  END IF;
  
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 🔴 Lệnh CHỮA CHÁY: Nâng cấp TOÀN BỘ user hiện tại lên làm Admin.
-- Do hiện tại bạn đang kẹt ở quyền employee, chạy lệnh này bạn sẽ lập tức lên Sếp!
UPDATE public.user_roles SET role = 'admin';
