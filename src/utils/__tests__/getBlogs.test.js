import fs from 'fs';
import path from 'path';
import { getAllBlogs } from '../getBlogs';
import { fetchTrackingContent } from '@/src/lib/trackingContent';
import { HIDDEN_POSTS, POST_META_FIXES } from '@/src/data/hiddenPosts';
import { LOCAL_POSTS } from '@/src/data/localPosts';
import sitemap from '@/src/app/sitemap';

jest.mock('@/src/lib/trackingContent', () => ({ fetchTrackingContent: jest.fn() }));
// github-slugger ships only as an ES module, which jest does not load; the TOC is not what is tested here
jest.mock('github-slugger', () => ({
  __esModule: true,
  default: class {
    slug(text) {
      return text;
    }
  },
}));

const supabaseRows = { data: [], error: null };
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({ from: () => ({ select: () => ({ order: async () => supabaseRows }) }) }),
}));

const row = slug => ({
  id: slug,
  slug,
  title: slug,
  content: '# x',
  tags: [],
  is_published: true,
  published_at: '2026-01-01',
});
const slugs = blogs => blogs.map(blog => blog._raw.flattenedPath);
const LOCAL_SLUGS = LOCAL_POSTS.map(post => post.slug);

describe('repo posts (localPosts.js)', () => {
  it('come after the tracking posts, and a tracking post with the same slug wins', async () => {
    const same = { ...row(LOCAL_SLUGS[0]), title: 'from tracking' };
    fetchTrackingContent.mockResolvedValueOnce({
      posts: [row('thu-hoi-pin-cu'), same],
      prices: [],
    });
    const blogs = await getAllBlogs();
    expect(slugs(blogs)).toEqual(['thu-hoi-pin-cu', LOCAL_SLUGS[0], ...LOCAL_SLUGS.slice(1)]);
    expect(blogs[1].title).toBe('from tracking');
  });

  it('still show when no source answers, and reach the sitemap', async () => {
    fetchTrackingContent.mockResolvedValue(null);
    supabaseRows.data = null;
    expect(slugs(await getAllBlogs())).toEqual(LOCAL_SLUGS);
    const urls = (await sitemap()).map(item => item.url);
    for (const slug of LOCAL_SLUGS) expect(urls).toContain(`https://baolongscrap.vn/blogs/${slug}`);
    fetchTrackingContent.mockReset();
  });

  it('are complete, link only to pages that exist, and use a cover that exists', () => {
    const root = path.join(__dirname, '..', '..', '..');
    for (const post of LOCAL_POSTS) {
      expect(post.id && post.title && post.content && post.published_at).toBeTruthy();
      expect(post.description.length).toBeLessThanOrEqual(155);
      expect(fs.existsSync(path.join(root, 'public', post.image))).toBe(true);
      expect(post.content).toContain('](/tieu-huy-tai-lieu-an-giang)');
      expect(post.content).toContain('](/thu-gom-chat-thai-y-te-an-giang)');
      for (const [, link] of post.content.matchAll(/\]\((\/[^)]*)\)/g)) {
        if (link.startsWith('/blogs/')) continue; // posts live in tracking; checked on the live site
        expect(fs.existsSync(path.join(root, 'src', 'app', link, 'page.js'))).toBe(true);
      }
    }
  });
});

describe('hidden posts', () => {
  it('are left out whether the posts come from tracking or from Supabase', async () => {
    const rows = ['thu-hoi-pin-cu', ...HIDDEN_POSTS.map(post => post.slug)].map(row);

    fetchTrackingContent.mockResolvedValueOnce({ posts: rows, prices: [] });
    expect(slugs(await getAllBlogs())).toEqual(['thu-hoi-pin-cu', ...LOCAL_SLUGS]);

    fetchTrackingContent.mockResolvedValueOnce(null);
    supabaseRows.data = rows;
    expect(slugs(await getAllBlogs())).toEqual(['thu-hoi-pin-cu', ...LOCAL_SLUGS]);
  });

  it('a fixed post gets the repo-side title and description, others keep theirs', async () => {
    const wrong = { ...row('rac-thai-nhua'), description: 'Integrating mindfulness practices...' };
    fetchTrackingContent.mockResolvedValueOnce({
      posts: [wrong, row('thu-hoi-pin-cu')],
      prices: [],
    });
    const [fixed, other] = await getAllBlogs();
    expect(fixed.description).toBe(POST_META_FIXES['rac-thai-nhua'].description);
    expect(fixed.title).toBe(POST_META_FIXES['rac-thai-nhua'].title);
    expect(fixed.content).toBe('# x');
    expect(other.title).toBe('thu-hoi-pin-cu');
  });

  it('each redirect to a page that exists, with a reason', () => {
    const app = path.join(__dirname, '..', '..', 'app');
    for (const post of HIDDEN_POSTS) {
      expect(post.reason).toBeTruthy();
      expect(fs.existsSync(path.join(app, post.to.slice(1), 'page.js'))).toBe(true);
    }
  });
});
