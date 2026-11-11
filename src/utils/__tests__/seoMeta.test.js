import { postMetaDescription, postMetaTitle } from '../seoMeta';

describe('postMetaTitle', () => {
  it('keeps a short title so the layout adds the site suffix', () => {
    expect(postMetaTitle('Phá Dỡ Công Trình Xây Dựng')).toBe('Phá Dỡ Công Trình Xây Dựng');
  });

  it('drops a brand the post title already ends with', () => {
    expect(postMetaTitle('Thu Hồi Pin Cũ - Bảo Long Scrap')).toBe('Thu Hồi Pin Cũ');
  });

  it('leaves the suffix off when the title is too long for it', () => {
    const long = 'Quy Định Về Tiêu Hủy Hồ Sơ Cập Nhật Mới Nhất Hướng Dẫn Thực Hiện';
    expect(postMetaTitle(long)).toEqual({ absolute: long });
  });
});

describe('postMetaDescription', () => {
  it('returns a short description unchanged', () => {
    expect(postMetaDescription('Dịch vụ phá dỡ công trình.')).toBe('Dịch vụ phá dỡ công trình.');
  });

  it('cuts a long description at a word boundary within 155 characters', () => {
    const out = postMetaDescription('Tài liệu hết hạn cần được tiêu hủy đúng cách. '.repeat(10));
    expect(out.length).toBeLessThanOrEqual(155);
    expect(out.endsWith('…')).toBe(true);
    expect(out).not.toMatch(/\s…$/);
  });

  it('handles a missing description', () => {
    expect(postMetaDescription(undefined)).toBe('');
  });
});
