-- Thêm giá trị 'driver' vào kiểu ENUM app_role (nếu chưa có)
-- Lưu ý: Trong PostgreSQL, lệnh ALTER TYPE ADD VALUE không thể chạy trong một transaction block thông thường.
-- Nếu bị lỗi trên Supabase, bạn hãy copy đoạn code này chạy riêng lẻ trong SQL Editor.

ALTER TYPE app_role ADD VALUE IF NOT EXISTS 'driver';
