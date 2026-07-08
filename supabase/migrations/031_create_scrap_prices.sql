-- Tạo bảng lưu trữ giá phế liệu
CREATE TABLE IF NOT EXISTS public.scrap_prices (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    category text NOT NULL,
    material text NOT NULL,
    price_min numeric NOT NULL,
    price_max numeric NOT NULL,
    unit text DEFAULT 'vnđ/kg',
    trend text DEFAULT 'stable',
    is_active boolean DEFAULT true,
    created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Bật Row Level Security (Bảo mật cấp dòng)
ALTER TABLE public.scrap_prices ENABLE ROW LEVEL SECURITY;

-- Policy 1: Bất kỳ ai (cả khách chưa đăng nhập) cũng có thể đọc các bảng giá được đánh dấu is_active = true
CREATE POLICY "Public can read active prices"
    ON public.scrap_prices
    FOR SELECT
    USING (is_active = true);

-- Policy 2: Chỉ Admin mới có quyền thêm/sửa/xóa (INSERT, UPDATE, DELETE, SELECT tất cả)
CREATE POLICY "Admins can manage scrap prices"
    ON public.scrap_prices
    USING (
        EXISTS (
            SELECT 1 FROM public.user_roles
            WHERE user_roles.user_id = auth.uid()
            AND user_roles.role = 'admin'
        )
    );

-- Tạo Trigger để tự động cập nhật trường updated_at mỗi khi có thay đổi
CREATE OR REPLACE FUNCTION update_scrap_prices_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_scrap_prices_timestamp
    BEFORE UPDATE ON public.scrap_prices
    FOR EACH ROW
    EXECUTE FUNCTION update_scrap_prices_updated_at();
