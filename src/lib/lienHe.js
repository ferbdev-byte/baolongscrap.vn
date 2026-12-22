const line = (value, max) =>
  String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

/** Fields of the /contact form -> the JSON /api/contact takes, or { error } to show next to the button. */
export function lienHeBody(fields) {
  const name = line(fields.ten, 120);
  const phone = line(fields.sdt, 20);
  const email = line(fields.email, 120);
  const text = String(fields.noiDung ?? '')
    .trim()
    .slice(0, 2000);
  if (name.length < 2) return { error: 'Vui lòng ghi tên của bạn hoặc tên cơ sở.' };
  // spaces, dots, dashes and brackets go: /api/contact takes at most 15 characters, "+84 (90) 000-0001" is 17
  const digits = phone.replace(/[\s.\-()]/g, '');
  if (!/^(?:\+?84|0)\d{8,10}$/.test(digits))
    return { error: 'Số điện thoại chưa đúng. Ví dụ: 090.000.0000.' };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return { error: 'Email chưa đúng. Có thể để trống.' };
  if (!text) return { error: 'Vui lòng ghi nội dung cần hỏi.' };
  return {
    name,
    phone: digits,
    email,
    service: line(fields.dichVu, 80),
    message: `${text}\nGửi từ form Liên hệ, trang /contact`,
  };
}
