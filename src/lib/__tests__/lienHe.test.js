import { lienHeBody } from '../lienHe';

describe('contact form on /contact', () => {
  const ok = {
    ten: 'Anh Minh',
    sdt: '0900 000 001',
    email: '',
    dichVu: 'Thu mua phế liệu',
    noiDung: 'Có khoảng 300 kg sắt vụn cần bán.',
  };

  it('turns the fields into the body /api/contact takes', () => {
    expect(lienHeBody(ok)).toEqual({
      name: 'Anh Minh',
      phone: '0900000001',
      email: '',
      service: 'Thu mua phế liệu',
      message: 'Có khoảng 300 kg sắt vụn cần bán.\nGửi từ form Liên hệ, trang /contact',
    });
  });

  it('asks again for a missing name, a wrong phone, a wrong email or an empty message', () => {
    expect(lienHeBody({ ...ok, ten: ' ' }).error).toMatch(/tên/);
    for (const sdt of ['', '123', 'abc', '09000000012345'])
      expect(lienHeBody({ ...ok, sdt }).error).toMatch(/điện thoại/);
    expect(lienHeBody({ ...ok, email: 'khong-phai-email' }).error).toMatch(/email/i);
    expect(lienHeBody({ ...ok, noiDung: '  ' }).error).toMatch(/nội dung/);
    expect(lienHeBody({ ...ok, sdt: '+84 900 000 001', email: 'a@b.vn' }).error).toBeUndefined();
  });

  it('sends any phone it accepts in a form /api/contact takes too', () => {
    // the API's own check, src/app/api/contact/route.js
    const api = /^[0-9+\s.()-]{8,15}$/;
    for (const sdt of ['+84 (90) 000-0001', '090.000.0000', '(+84) 912 345 678', '0912-345-678']) {
      const b = lienHeBody({ ...ok, sdt });
      expect(b.error).toBeUndefined();
      expect(b.phone).toMatch(api);
    }
  });

  it('keeps the name on one short line and the message within 2000 characters', () => {
    const b = lienHeBody({ ...ok, ten: 'A\n'.repeat(200), noiDung: 'x'.repeat(5000) });
    expect(b.name).not.toContain('\n');
    expect(b.name.length).toBeLessThanOrEqual(120);
    expect(b.message.length).toBeLessThanOrEqual(
      2000 + '\nGửi từ form Liên hệ, trang /contact'.length
    );
  });
});
