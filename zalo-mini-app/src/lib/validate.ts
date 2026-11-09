// Mirrors the checks in the website's /api/contact so users see errors before sending.
export type ContactForm = { name: string; email: string; phone: string; service: string; message: string };

export function validateContact(f: ContactForm): string | null {
  if (!f.name.trim() || !f.email.trim() || !f.message.trim())
    return "Vui lòng điền đầy đủ Họ tên, Email và Nội dung";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) return "Email không hợp lệ";
  if (f.phone.trim() && !/^[0-9+\s.()-]{8,15}$/.test(f.phone.trim())) return "Số điện thoại không hợp lệ";
  return null;
}
