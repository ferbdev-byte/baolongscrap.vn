// Sell/destroy request from the Mini App. Mirrors /api/contact's checks so errors show before sending.
export type RequestForm = {
  material: string;
  weight: string;
  address: string;
  note: string;
  name: string;
  phone: string;
};

export type RequestErrors = Partial<Record<keyof RequestForm, string>>;

export function validateRequest(f: RequestForm): RequestErrors {
  const e: RequestErrors = {};
  if (!f.material) e.material = "Chọn loại phế liệu / dịch vụ";
  if (!f.address.trim()) e.address = "Nhập địa chỉ thu gom";
  if (!f.name.trim()) e.name = "Nhập họ tên";
  if (!/^[0-9+\s.()-]{8,15}$/.test(f.phone.trim())) e.phone = "Số điện thoại không hợp lệ";
  return e;
}

// /api/contact stores one free-text message; keep it readable for staff in Telegram/admin.
export const toMessage = (f: RequestForm) =>
  [
    `Loại: ${f.material}`,
    f.weight && `Khối lượng: ${f.weight}`,
    `Địa chỉ thu gom: ${f.address.trim()}`,
    f.note.trim() && `Ghi chú: ${f.note.trim()}`,
    "(Gửi từ Zalo Mini App)",
  ]
    .filter(Boolean)
    .join("\n");
