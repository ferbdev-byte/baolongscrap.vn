/**
 * The "Nhận báo giá" form on the service pages (B100): what the visitor typed, checked and turned into the body /api/contact takes.
 * The facility name goes in as the name, the rest in the message, so the request reaches tracking (and the hub's customer list)
 * through the same path as the contact form. No price is ever shown: the quote is "theo khối lượng".
 */
const line = (value, max) => String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export function baoGiaBody(fields, serviceName, slug) {
  const coSo = line(fields.coSo, 120);
  const loaiHinh = line(fields.loaiHinh, 60);
  const diaChi = line(fields.diaChi, 200);
  const khoiLuong = line(fields.khoiLuong, 100);
  const sdt = line(fields.sdt, 20);
  if (coSo.length < 2) return { error: 'Vui lòng ghi tên cơ sở.' };
  if (diaChi.length < 5) return { error: 'Vui lòng ghi địa chỉ để chúng tôi hẹn lịch thu gom.' };
  if (!/^(?:\+?84|0)\d{8,10}$/.test(sdt.replace(/[\s.\-()]/g, ''))) return { error: 'Số điện thoại chưa đúng.' };
  const message = [
    loaiHinh && 'Loại hình: ' + loaiHinh,
    'Địa chỉ: ' + diaChi,
    khoiLuong && 'Khối lượng ước tính: ' + khoiLuong,
    'Gửi từ form Nhận báo giá, trang /' + line(slug, 80),
  ].filter(Boolean).join('\n');
  return { name: coSo, phone: sdt, service: line(serviceName, 80), message };
}

/** What the visitor sees once the request went through (B102): received, a call back in office hours, Zalo for anything urgent. No price. */
export function xacNhan(coSo, phone) {
  const ten = line(coSo, 120);
  return [
    `Đã nhận yêu cầu báo giá${ten ? ' của ' + ten : ''}.`,
    'Chúng tôi sẽ gọi lại trong giờ hành chính để hỏi thêm loại chất thải, khối lượng và lịch thu gom, rồi báo giá theo khối lượng.',
    `Cần gấp, nhắn Zalo hoặc gọi ${line(phone, 20) || 'cho chúng tôi'}.`,
  ];
}
