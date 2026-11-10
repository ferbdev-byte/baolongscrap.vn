import { fetchTrackingContent, fetchTrackingLookup, jobToTracking, postToBlogRow, trackingContentEnabled } from '../trackingContent';

const KEY = 'bls_' + 'a'.repeat(48);
const ENV = { TRACKING_CONTENT: '1', TRACKING_API_URL: 'https://tracking.example.com/', TRACKING_SITE_KEY: KEY };
const post = {
  id: '11111111-1111-4111-8111-111111111111', slug: 'bai-mot', title: 'Bài một', description: 'Mô tả', content: '## Nội dung', image: '/blogs/a.jpg',
  author: 'Bảo Long Scrap', tags: ['một', 'hai'], publishedAt: '2026-07-06T19:41:39.241Z', createdAt: '2026-07-06T19:41:39.241Z', updatedAt: '2026-07-07T01:00:00.000Z',
};
const answer = (body, ok = true) => jest.fn().mockResolvedValue({ ok, json: async () => body });

describe('trackingContentEnabled', () => {
  it('needs the switch AND the address AND the key', () => {
    expect(trackingContentEnabled(ENV)).toBe(true);
    expect(trackingContentEnabled({ ...ENV, TRACKING_CONTENT: undefined })).toBe(false);
    expect(trackingContentEnabled({ ...ENV, TRACKING_CONTENT: '0' })).toBe(false);
    expect(trackingContentEnabled({ ...ENV, TRACKING_API_URL: '' })).toBe(false);
    expect(trackingContentEnabled({ ...ENV, TRACKING_SITE_KEY: undefined })).toBe(false);
    expect(trackingContentEnabled({})).toBe(false);
  });
});

describe('postToBlogRow', () => {
  it('gives the shape the Supabase `blogs` row had, so the pages do not change', () => {
    expect(postToBlogRow(post)).toEqual({
      id: post.id, title: 'Bài một', slug: 'bai-mot', description: 'Mô tả', content: '## Nội dung', image: '/blogs/a.jpg', author: 'Bảo Long Scrap', tags: ['một', 'hai'],
      is_published: true, published_at: post.publishedAt, created_at: post.createdAt, updated_at: post.updatedAt,
    });
  });
  it('fills what may be missing', () => {
    const row = postToBlogRow({ ...post, description: null, image: null, tags: null });
    expect(row.description).toBe('');
    expect(row.image).toBeNull();
    expect(row.tags).toEqual([]);
  });
});

describe('fetchTrackingContent', () => {
  it('asks tracking with the site key only, and maps the posts', async () => {
    const fetchImpl = answer({ posts: [post], prices: [{ id: 'p1', category: 'Kim loại', material: 'Sắt vụn', unit: 'vnđ/kg', trend: 'up' }] });
    const result = await fetchTrackingContent({ env: ENV, fetchImpl });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://tracking.example.com/api/v1/public/site/content');
    expect(init.headers).toEqual({ 'X-Site-Key': KEY });
    expect(init.method).toBeUndefined();
    expect(init.body).toBeUndefined();
    expect(result.posts[0].slug).toBe('bai-mot');
    expect(result.posts[0].is_published).toBe(true);
    expect(result.prices).toHaveLength(1);
  });

  it('does nothing at all when it is switched off', async () => {
    const fetchImpl = answer({ posts: [post], prices: [] });
    expect(await fetchTrackingContent({ env: { ...ENV, TRACKING_CONTENT: undefined }, fetchImpl })).toBeNull();
    expect(await fetchTrackingContent({ env: {}, fetchImpl })).toBeNull();
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('returns null, never throws, for a refusal, a wrong shape or a network error, and logs only the error name', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(await fetchTrackingContent({ env: ENV, fetchImpl: answer({ error: 'x' }, false) })).toBeNull();
    expect(await fetchTrackingContent({ env: ENV, fetchImpl: answer({ posts: 'no' }) })).toBeNull();
    expect(await fetchTrackingContent({ env: ENV, fetchImpl: answer(null) })).toBeNull();
    const failing = jest.fn().mockRejectedValue(Object.assign(new Error('boom ' + KEY), { name: 'TimeoutError' }));
    expect(await fetchTrackingContent({ env: ENV, fetchImpl: failing })).toBeNull();
    const logged = spy.mock.calls.flat().join(' ');
    expect(logged).toContain('TimeoutError');
    expect(logged).not.toContain(KEY);
    spy.mockRestore();
  });

  it('gives an empty list as it is: the caller decides what an empty answer means', async () => {
    const result = await fetchTrackingContent({ env: ENV, fetchImpl: answer({ posts: [], prices: [] }) });
    expect(result).toEqual({ posts: [], prices: [] });
  });
});

describe('jobToTracking', () => {
  const job = { code: 'BL-ABCDE-FGHJK', serviceType: 'Tiêu hủy giấy', status: 'DESTROYED', videoUrl: 'https://drive.example.com/v', certificateUrl: null, createdAt: '2026-11-10T01:00:00.000Z', updatedAt: '2026-11-10T02:00:00.000Z' };
  it('gives the shape the lookup API always had, with the old status words, and no client name', () => {
    expect(jobToTracking(job)).toEqual({ tracking_code: 'BL-ABCDE-FGHJK', service_type: 'Tiêu hủy giấy', status: 'destroyed', video_url: 'https://drive.example.com/v', certificate_url: null, created_at: job.createdAt, updated_at: job.updatedAt });
    expect(JSON.stringify(jobToTracking({ ...job, clientName: 'Bệnh viện mẫu' }))).not.toContain('Bệnh viện');
    for (const [from, to] of [['RECEIVED', 'received'], ['PROCESSING', 'processing'], ['DESTROYED', 'destroyed'], ['COMPLETED', 'completed'], ['WHATEVER', 'received']]) expect(jobToTracking({ ...job, status: from }).status).toBe(to);
  });
});

describe('fetchTrackingLookup', () => {
  const job = { code: 'BL-ABCDE-FGHJK', serviceType: 'x', status: 'RECEIVED', videoUrl: null, certificateUrl: null, createdAt: 'a', updatedAt: 'b' };
  it('is off (null) unless tracking is switched on, and then asks only for the code, with the key', async () => {
    const fetchImpl = answer({ found: true, job });
    expect(await fetchTrackingLookup('BL-ABCDE-FGHJK', { env: {}, fetchImpl })).toBeNull();
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(await fetchTrackingLookup(' BL-ABCDE-FGHJK ', { env: ENV, fetchImpl })).toEqual({ found: true, job });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://tracking.example.com/api/v1/public/site/destruction/BL-ABCDE-FGHJK');
    expect(init.headers).toEqual({ 'X-Site-Key': KEY });
    expect(init.body).toBeUndefined();
  });
  it('keeps a hostile code from changing the address it asks for', async () => {
    const fetchImpl = answer({ found: false });
    await fetchTrackingLookup('../../content?x=1#', { env: ENV, fetchImpl });
    expect(fetchImpl.mock.calls[0][0]).toBe('https://tracking.example.com/api/v1/public/site/destruction/..%2F..%2Fcontent%3Fx%3D1%23');
  });
  it('says not found, or error: an error is never turned into "not found"', async () => {
    expect(await fetchTrackingLookup('BL-ABCDE-FGHJK', { env: ENV, fetchImpl: answer({ found: false }) })).toEqual({ found: false });
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(await fetchTrackingLookup('x', { env: ENV, fetchImpl: answer({ error: 'x' }, false) })).toEqual({ error: true });
    expect(await fetchTrackingLookup('x', { env: ENV, fetchImpl: answer({ weird: 1 }) })).toEqual({ error: true });
    expect(await fetchTrackingLookup('x', { env: ENV, fetchImpl: jest.fn().mockRejectedValue(Object.assign(new Error('boom ' + KEY), { name: 'TimeoutError' })) })).toEqual({ error: true });
    expect(spy.mock.calls.flat().join(' ')).not.toContain(KEY);
    spy.mockRestore();
  });
});
