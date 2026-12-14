import { baoGiaBody, xacNhan } from '../baoGia';

describe('Nhận báo giá form', () => {
  const ok = { coSo: 'Nha khoa Ví Dụ', loaiHinh: 'Nha khoa', diaChi: 'Phường Rạch Giá, An Giang', khoiLuong: 'khoảng 5 kg mỗi tháng', sdt: '0900 000 001' };

  it('turns the facility into the contact body: facility as name, the rest in the message', () => {
    expect(baoGiaBody(ok, 'Thu gom chất thải y tế', 'thu-gom-chat-thai-y-te-an-giang')).toEqual({
      name: 'Nha khoa Ví Dụ',
      phone: '0900 000 001',
      service: 'Thu gom chất thải y tế',
      message: 'Loại hình: Nha khoa\nĐịa chỉ: Phường Rạch Giá, An Giang\nKhối lượng ước tính: khoảng 5 kg mỗi tháng\nGửi từ form Nhận báo giá, trang /thu-gom-chat-thai-y-te-an-giang',
    });
  });

  it('asks again for a missing name, address or a wrong phone', () => {
    expect(baoGiaBody({ ...ok, coSo: ' ' }, 'x', 'y').error).toMatch(/tên cơ sở/);
    expect(baoGiaBody({ ...ok, diaChi: 'AG' }, 'x', 'y').error).toMatch(/địa chỉ/);
    for (const sdt of ['123', '09000000012345', 'abc']) expect(baoGiaBody({ ...ok, sdt }, 'x', 'y').error).toMatch(/điện thoại/);
    expect(baoGiaBody({ ...ok, sdt: '+84 900 000 001' }, 'x', 'y').error).toBeUndefined();
  });

  it('keeps every line short and on one line', () => {
    const b = baoGiaBody({ ...ok, coSo: 'A'.repeat(500), khoiLuong: 'x\n\ny' }, 'x', 'y');
    expect(b.name.length).toBe(120);
    expect(b.message).toContain('Khối lượng ước tính: x y');
  });

  it('confirms in plain words: received, call back in office hours, Zalo for urgent, no price', () => {
    const t = xacNhan('Nha khoa Ví Dụ', '087.678.9252').join(' ');
    expect(t).toContain('Đã nhận yêu cầu báo giá của Nha khoa Ví Dụ.');
    expect(t).toContain('giờ hành chính');
    expect(t).toContain('nhắn Zalo hoặc gọi 087.678.9252');
    expect(t).not.toMatch(/\d\s*(?:đ|đồng|nghìn|triệu)/);
  });
});
