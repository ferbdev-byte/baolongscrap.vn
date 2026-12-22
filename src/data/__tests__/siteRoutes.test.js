import sitemap from '@/src/app/sitemap';
import { getAllBlogs } from '@/src/utils/getBlogs';

const nextConfig = require('../../../next.config.js');
const sitemapConfig = require('../../../next-sitemap.config.js');

jest.mock('@/src/utils/getBlogs', () => ({ getAllBlogs: jest.fn() }));

describe('the redesign keeps every address', () => {
  it('redirects none of the pages that still exist', async () => {
    const sources = (await nextConfig.redirects()).map(rule => rule.source);
    const kept = [
      '/categories/:slug*',
      '/ecolong',
      '/blog',
      '/careers',
      '/about',
      '/contact',
      '/ho-so-nang-luc',
    ];
    expect(sources.filter(source => kept.includes(source))).toEqual([]);
  });

  it('lists the category pages it listed before, and the new company profile page, in the static sitemap', async () => {
    const staticUrls = (await sitemapConfig.additionalPaths({})).map(item => item.loc);
    expect(staticUrls).toEqual(
      expect.arrayContaining([
        'https://baolongscrap.vn/categories/all',
        'https://baolongscrap.vn/categories/tieu-huy-giay',
        'https://baolongscrap.vn/ho-so-nang-luc',
      ])
    );
  });

  it('lists the company profile page in the app sitemap', async () => {
    getAllBlogs.mockResolvedValue([]);
    expect((await sitemap()).map(item => item.url)).toContain(
      'https://baolongscrap.vn/ho-so-nang-luc'
    );
  });
});
