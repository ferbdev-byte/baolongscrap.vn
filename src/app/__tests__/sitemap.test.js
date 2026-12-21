import sitemap from '../sitemap';
import { getAllBlogs } from '@/src/utils/getBlogs';

jest.mock('@/src/utils/getBlogs', () => ({ getAllBlogs: jest.fn() }));

const post = (slug, publishedAt, updatedAt) => ({
  _raw: { flattenedPath: slug },
  isPublished: true,
  publishedAt,
  updatedAt,
});

describe('sitemap lastmod', () => {
  it('uses real dates only: posts their own, home and /blog the newest post, other pages none', async () => {
    getAllBlogs.mockResolvedValue([post('a', '2026-01-01', '2026-03-05'), post('b', '2026-02-01')]);
    const byPath = Object.fromEntries(
      (await sitemap()).map(item => [item.url.replace('https://baolongscrap.vn', ''), item])
    );
    expect(byPath['/blogs/a'].lastModified).toEqual(new Date('2026-03-05'));
    expect(byPath['/blogs/b'].lastModified).toEqual(new Date('2026-02-01'));
    expect(byPath[''].lastModified).toEqual(new Date('2026-03-05'));
    expect(byPath['/blog'].lastModified).toEqual(new Date('2026-03-05'));
    expect(byPath['/contact'].lastModified).toBeUndefined();
    expect(byPath['/thu-mua-phe-lieu-rach-gia'].lastModified).toBeUndefined();
  });

  it('sends no lastmod at all when there is no post', async () => {
    getAllBlogs.mockResolvedValue([]);
    expect((await sitemap()).every(item => item.lastModified === undefined)).toBe(true);
  });
});
