// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToStaticMarkup } from 'react-dom/server.node';
import BlogList from '../blog/page';
import BlogPost, { generateMetadata, generateStaticParams } from '../blogs/[slug]/page';
import Category, {
  generateMetadata as categoryMetadata,
  generateStaticParams as categoryParams,
} from '../categories/[slug]/page';
import { getAllBlogs } from '@/src/utils/getBlogs';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import siteMetadata from '@/src/utils/siteMetaData';

jest.mock('@/src/utils/getBlogs', () => ({ getAllBlogs: jest.fn() }));
// github-slugger ships only as an ES module, which jest does not load; this is its rule for the plain
// lowercase words and hyphens of the tags below (it also strips punctuation, which they have none of)
jest.mock('github-slugger', () => {
  const slug = text => text.toLowerCase().replace(/ /g, '-');
  return {
    __esModule: true,
    slug,
    default: class {
      slug(text) {
        return slug(text);
      }
    },
  };
});
// The body needs the ESM-only MDX packages; this file checks the page around it
jest.mock('@/src/components/BlogSite/PostBody', () => () => null);
// on React 18 a priority image falls back to next/head, which warns outside a Next render
jest.mock('next/image', () => () => null);

const post = (slug, publishedAt, extra = {}) => ({
  _id: slug,
  _raw: { flattenedPath: slug },
  url: `/blogs/${slug}`,
  title: `Bài ${slug}`,
  description: `Mô tả ${slug}`,
  isPublished: true,
  publishedAt,
  updatedAt: publishedAt,
  tags: ['tiêu hủy giấy'],
  toc: [],
  image: { filePath: `/blogs/${slug}.jpg`, width: 1200, height: 630 },
  readingTime: { text: '4 min read' },
  ...extra,
});

const POSTS = [
  post('cu', '2025-01-05T08:00:00.000Z'),
  post('moi', '2026-11-11T08:00:00.000Z', {
    updatedAt: '2026-12-01T08:00:00.000Z',
    tags: ['tiêu hủy giấy', 'phế-liệu'],
    toc: [
      { level: 'two', text: 'Một', slug: 'mot' },
      { level: 'three', text: 'Hai', slug: 'hai' },
    ],
  }),
  post('nhap', '2026-12-10T08:00:00.000Z', { isPublished: false, tags: ['bản nháp'] }),
];

beforeEach(() => getAllBlogs.mockResolvedValue(POSTS));

// Server-rendered HTML, as the visitor and Google get it, read back through the DOM
const render = element => {
  const container = document.createElement('div');
  container.innerHTML = renderToStaticMarkup(element);
  return { container };
};
const hrefs = (container, selector = 'a') =>
  [...container.querySelectorAll(selector)].map(a => a.getAttribute('href'));
const jsonLd = container =>
  [...container.querySelectorAll('script[type="application/ld+json"]')].map(s =>
    JSON.parse(s.textContent)
  );

describe('/blog', () => {
  it('shows the published posts as cards, newest first, under one H1, with the topics', async () => {
    const { container } = render(await BlogList());
    expect(container.querySelectorAll('h1')).toHaveLength(1);
    expect(hrefs(container, '.bv-luoi h2 a')).toEqual(['/blogs/moi', '/blogs/cu']);
    expect(container.querySelector('.bv-luoi time').textContent).toBe('11/11/2026');
    // topics of published posts only, the draft's topic is not offered
    expect(hrefs(container, '.bv-chude a')).toEqual([
      '/blog',
      '/categories/phế-liệu',
      '/categories/tiêu-hủy-giấy',
    ]);
    expect(container.querySelector('.bv-chude [aria-current="page"]').textContent).toBe('Tất cả');
    expect(jsonLd(container)[0]['@graph'][0]['@type']).toBe('CollectionPage');
  });

  it('says so when there is no post', async () => {
    getAllBlogs.mockResolvedValue([]);
    const { container } = render(await BlogList());
    expect(container.querySelector('.bv-luoi')).toBeNull();
    expect(container.querySelector('.bv-chude')).toBeNull();
    expect(container.querySelector('.bv-rong').textContent).toBe('Chưa có bài viết nào.');
  });
});

describe('/blogs/[slug]', () => {
  it('keeps every post URL and its metadata', async () => {
    expect(await generateStaticParams()).toEqual([
      { slug: 'cu' },
      { slug: 'moi' },
      { slug: 'nhap' },
    ]);
    const meta = await generateMetadata({ params: { slug: 'moi' } });
    expect(meta.title).toBe('Bài moi');
    expect(meta.alternates.canonical).toBe('/blogs/moi');
    expect(meta.openGraph.url).toBe('https://baolongscrap.vn/blogs/moi');
    expect(meta.openGraph.modifiedTime).toBe('2026-12-01T08:00:00.000Z');
    expect(meta.openGraph.images[0].url).toBe('https://baolongscrap.vn/blogs/moi.jpg');
    expect(meta.twitter.card).toBe('summary_large_image');
  });

  it('answers 404 for a slug the blog does not have (hidden posts are never returned)', async () => {
    await expect(generateMetadata({ params: { slug: 'hotel-anhdao' } })).rejects.toThrow(
      'NEXT_NOT_FOUND'
    );
    await expect(BlogPost({ params: { slug: 'khong-co' } })).rejects.toThrow('NEXT_NOT_FOUND');
  });

  it('renders one H1, the dates, contents, topics, related posts, services, the phone and the JSON-LD', async () => {
    const { container } = render(await BlogPost({ params: { slug: 'moi' } }));
    const h1 = container.querySelectorAll('h1');
    expect(h1).toHaveLength(1);
    expect(h1[0].textContent).toBe('Bài moi');
    expect(hrefs(container, '.vet a')).toEqual(['/', '/blog']);
    expect(container.querySelector('.bv-ngay').textContent).toBe(
      'Đăng ngày 11/11/2026, cập nhật 01/12/2026 · 4 phút đọc'
    );
    // one contents list, drawn beside the text and folded above it; CSS shows one of the two
    expect(container.querySelectorAll('nav[aria-label="Mục lục bài viết"]')).toHaveLength(1);
    expect(hrefs(container, '.bv-muc-ben a')).toEqual(['#mot', '#hai']);
    expect(hrefs(container, '.bv-muc-gon a')).toEqual(['#mot', '#hai']);
    expect(container.querySelector('.bv-muc-con a').textContent).toBe('Hai');

    expect(hrefs(container, '.bv-the a')).toEqual([
      '/categories/tiêu-hủy-giấy',
      '/categories/phế-liệu',
    ]);
    expect(container.querySelector('.bv-the').textContent).toBe('Chủ đề: tiêu hủy giấy, phế liệu');
    // the ask for a Google review closes the article, before the related posts
    expect(hrefs(container, 'article .bv-danh-gia a')).toEqual([siteMetadata.googleReview]);
    // related posts as cards: the draft never shows
    expect(hrefs(container, '.bv-luoi h3 a')).toEqual(['/blogs/cu']);
    expect(hrefs(container, '.dv-ds a')).toEqual(LOCAL_PAGES.map(page => `/${page.slug}`));
    expect(hrefs(container)).not.toContain('/blogs/nhap');
    expect(hrefs(container)).toEqual(
      expect.arrayContaining([`tel:${COMPANY.phoneIntl}`, COMPANY.zalo])
    );

    const [[posting, crumbs]] = jsonLd(container);
    expect(posting['@type']).toBe('BlogPosting');
    expect(crumbs['@type']).toBe('BreadcrumbList');
  });

  it('shows no update date when the post was not changed after the day it came out', async () => {
    const { container } = render(await BlogPost({ params: { slug: 'cu' } }));
    expect(container.querySelector('.bv-ngay').textContent).toBe(
      'Đăng ngày 05/01/2025 · 4 phút đọc'
    );
    expect(container.querySelector('.bv-muc')).toBeNull();
  });
});

describe('/categories/[slug]', () => {
  // Next hands the page the slug as it stands in the URL: percent-encoded
  const params = tag => ({ params: { slug: encodeURIComponent(tag) } });

  it('keeps the topic URLs and their metadata, out of the index but followed', async () => {
    expect(await categoryParams()).toEqual(
      expect.arrayContaining([{ slug: 'all' }, { slug: 'tiêu-hủy-giấy' }, { slug: 'phế-liệu' }])
    );
    expect(await categoryMetadata(params('all'))).toEqual({
      title: 'Tất Cả Bài Viết',
      description:
        'Tất cả bài viết của Bảo Long Scrap, đơn vị tiêu hủy tài liệu và thu gom chất thải y tế tại Rạch Giá, An Giang.',
      alternates: { canonical: '/categories/all' },
      robots: { index: false, follow: true },
    });
    expect(await categoryMetadata(params('tiêu-hủy-giấy'))).toEqual({
      title: 'Chủ Đề: tiêu hủy giấy',
      description:
        '2 bài viết về tiêu hủy giấy của Bảo Long Scrap, đơn vị tiêu hủy tài liệu và thu gom chất thải y tế tại Rạch Giá, An Giang.',
      alternates: { canonical: `/categories/${encodeURIComponent('tiêu-hủy-giấy')}` },
      robots: { index: false, follow: true },
    });
  });

  it('shows the posts of one topic as cards under one H1 and marks the topic', async () => {
    const { container } = render(await Category(params('phế-liệu')));
    const h1 = container.querySelectorAll('h1');
    expect(h1).toHaveLength(1);
    expect(h1[0].textContent).toBe('Chủ đề: phế liệu');
    expect(hrefs(container, '.vet a')).toEqual(['/', '/blog']);
    expect(hrefs(container, '.bv-luoi h2 a')).toEqual(['/blogs/moi']);
    expect(container.querySelector('.bv-chude [aria-current="page"]').textContent).toBe('phế liệu');
  });

  it('shows every published post on /categories/all, newest first', async () => {
    const { container } = render(await Category(params('all')));
    expect(container.querySelector('h1').textContent).toBe('Tất cả bài viết');
    expect(hrefs(container, '.bv-luoi h2 a')).toEqual(['/blogs/moi', '/blogs/cu']);
  });

  it('answers 404 for a topic no published post has', async () => {
    await expect(Category(params('khong-co'))).rejects.toThrow('NEXT_NOT_FOUND');
    await expect(Category(params('bản-nháp'))).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
