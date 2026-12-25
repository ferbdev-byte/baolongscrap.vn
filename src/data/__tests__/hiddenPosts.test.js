const { HIDDEN_POSTS, REMOVED_POSTS, POST_META_FIXES } = require('../hiddenPosts');
const nextConfig = require('../../../next.config.js');

describe('post redirects', () => {
  const all = [...HIDDEN_POSTS, ...REMOVED_POSTS];

  it('has one rule per old slug', () => {
    const slugs = all.map(post => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('never sends a visitor to another redirected post', () => {
    const redirected = new Set(all.map(post => `/blogs/${post.slug}`));
    all.forEach(post => expect(redirected.has(post.to)).toBe(false));
  });

  it('next.config answers a 301 for every removed post', async () => {
    const rules = await nextConfig.redirects();
    REMOVED_POSTS.forEach(post =>
      expect(rules).toContainEqual({
        source: `/blogs/${post.slug}`,
        destination: post.to,
        statusCode: 301,
      })
    );
  });
});

// B245: these four posts stopped aiming at the head terms of /tieu-huy-tai-lieu-an-giang
describe('posts that used to compete with the document-destruction page', () => {
  const slugs = [
    'tieu-huy-ho-so-het-han-truong-hoc-benh-vien-an-giang',
    'cong-ty-tieu-huy-tai-lieu-ho-so-giay-tai-kien-giang-bao-long-scrap',
    'dich-vu-tieu-huy-tai-lieu-dinh-ky-cho-cac-truong-dai-hoc-cao-dang',
    'nhung-tieu-chi-quan-trong-khi-chon-dich-vu-tieu-huy-tai-lieu-cho-truong-hoc',
  ];
  const HEAD_TERMS = /tiêu hủy (tài liệu|hồ sơ) (an|kiên) giang|dịch vụ tiêu hủy tài liệu/i;

  const fixes = Object.entries(POST_META_FIXES).filter(([slug]) => slugs.includes(slug));

  it('has a fix for each of the four', () => {
    expect(fixes).toHaveLength(slugs.length);
  });

  it.each(fixes)('%s has its own title and description', (slug, { title, description }) => {
    expect(`${title} ${description}`).not.toMatch(HEAD_TERMS);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeLessThanOrEqual(155);
  });

  it('keeps every post live: none is hidden or redirected', () => {
    const gone = new Set([...HIDDEN_POSTS, ...REMOVED_POSTS].map(post => post.slug));
    slugs.forEach(slug => expect(gone.has(slug)).toBe(false));
  });
});
