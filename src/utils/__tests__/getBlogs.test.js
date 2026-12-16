import fs from 'fs';
import path from 'path';
import { getAllBlogs } from '../getBlogs';
import { fetchTrackingContent } from '@/src/lib/trackingContent';
import { HIDDEN_POSTS, POST_META_FIXES } from '@/src/data/hiddenPosts';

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

describe('hidden posts', () => {
  it('are left out whether the posts come from tracking or from Supabase', async () => {
    const rows = ['thu-hoi-pin-cu', ...HIDDEN_POSTS.map(post => post.slug)].map(row);

    fetchTrackingContent.mockResolvedValueOnce({ posts: rows, prices: [] });
    expect(slugs(await getAllBlogs())).toEqual(['thu-hoi-pin-cu']);

    fetchTrackingContent.mockResolvedValueOnce(null);
    supabaseRows.data = rows;
    expect(slugs(await getAllBlogs())).toEqual(['thu-hoi-pin-cu']);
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
