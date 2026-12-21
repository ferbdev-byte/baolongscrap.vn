const fs = require('fs');
const path = require('path');
const siteMetadata = require('../siteMetaData');

describe('nút Đánh giá chúng tôi trên Google', () => {
  it('link mở ô viết đánh giá của đúng hồ sơ Google', () => {
    const u = new URL(siteMetadata.googleReview);
    expect(u.protocol).toBe('https:');
    expect(u.hostname).toBe('www.google.com');
    expect(u.hash).toBe('#lrd=0x31a0b554b75f0c41:0xbd4d768eeec11fb3,3,,,,');
  });

  it('chỉ xin nhận xét thật: không hứa quà, không xin số sao', () => {
    const src = fs.readFileSync(path.join(__dirname, '../../components/UI/GoogleReviewButton.js'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
    for (const cam of ['quà', 'tặng', '5 sao', 'giảm giá', 'khuyến mãi']) expect(src).not.toContain(cam);
  });

  it('có ở trang liên hệ và cuối bài blog', () => {
    for (const p of ['../../app/(about)/contact/page.js', '../../app/blogs/[slug]/page.js']) {
      expect(fs.readFileSync(path.join(__dirname, p), 'utf8')).toContain('<GoogleReviewButton');
    }
  });
});
