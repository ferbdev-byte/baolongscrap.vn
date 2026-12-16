const { HIDDEN_POSTS, REMOVED_POSTS } = require('../hiddenPosts');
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
