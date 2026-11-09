import { afterResponse, forwardToTracking, trackingBody } from '../trackingForward';

const ENV = { TRACKING_API_URL: 'https://tracking.example.com/', TRACKING_SITE_KEY: 'bls_' + 'a'.repeat(48) };
const visitor = { name: '  Nguyễn  Văn   Mẫu ', email: 'Mau@Example.com', phone: '0901 234 567', service: 'Thu mua phế liệu', message: 'Cần báo giá.', ip: '203.0.113.9, 10.0.0.1' };

describe('trackingBody', () => {
  it('sends exactly the fields tracking accepts, cleaned', () => {
    const body = trackingBody({ ...visitor, source: 'FORM' });
    expect(Object.keys(body).sort()).toEqual(['clientIp', 'consent', 'email', 'id', 'message', 'name', 'phone', 'service', 'source']);
    expect(body).toMatchObject({ name: 'Nguyễn Văn Mẫu', email: 'mau@example.com', phone: '0901234567', consent: true, source: 'FORM', clientIp: '203.0.113.9' });
    expect(body.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/);
  });

  it('accepts an e-mail without a phone and a phone without an e-mail, and drops what tracking would refuse', () => {
    expect(trackingBody({ ...visitor, phone: '' })).not.toHaveProperty('phone');
    expect(trackingBody({ ...visitor, email: '' })).not.toHaveProperty('email');
    expect(trackingBody({ ...visitor, phone: '123' })).not.toHaveProperty('phone');
    expect(trackingBody({ ...visitor, email: 'not-an-email', phone: '' })).toBeNull();
    expect(trackingBody({ ...visitor, email: '', phone: '' })).toBeNull();
    expect(trackingBody({ ...visitor, name: '   ' })).toBeNull();
  });

  it('trims to the limits, marks Zalo, and leaves out an unknown address', () => {
    expect(trackingBody({ ...visitor, name: 'x'.repeat(300) }).name).toHaveLength(120);
    expect(trackingBody({ ...visitor, message: 'm'.repeat(2000) }).message).toHaveLength(1000);
    expect(trackingBody({ ...visitor, source: 'ZALO' }).source).toBe('ZALO');
    expect(trackingBody({ ...visitor, source: 'anything' }).source).toBe('FORM');
    expect(trackingBody({ ...visitor, ip: 'unknown' })).not.toHaveProperty('clientIp');
  });
});

describe('afterResponse', () => {
  const KEY = Symbol.for('@vercel/request-context');

  afterEach(() => {
    delete globalThis[KEY];
  });

  it('hands the promise to the platform so the function stays alive until it settles', () => {
    const waitUntil = jest.fn();
    globalThis[KEY] = { get: () => ({ waitUntil }) };
    const pending = Promise.resolve(1);
    afterResponse(pending);
    expect(waitUntil).toHaveBeenCalledWith(pending);
  });

  it('does nothing, and never throws, without a platform context', () => {
    expect(() => afterResponse(Promise.resolve(1))).not.toThrow();
    globalThis[KEY] = { get: () => { throw new Error('boom'); } };
    expect(() => afterResponse(Promise.resolve(1))).not.toThrow();
  });
});

describe('forwardToTracking', () => {
  it('does nothing and calls nothing until both settings exist', async () => {
    const fetchImpl = jest.fn();
    expect(await forwardToTracking(visitor, { env: {}, fetchImpl })).toEqual({ sent: false, reason: 'disabled' });
    expect(await forwardToTracking(visitor, { env: { TRACKING_API_URL: 'https://x' }, fetchImpl })).toEqual({ sent: false, reason: 'disabled' });
    expect(await forwardToTracking(visitor, { env: { TRACKING_SITE_KEY: 'k' }, fetchImpl })).toEqual({ sent: false, reason: 'disabled' });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('posts to the public leads endpoint with the key in a header, never in the body or the address', async () => {
    const fetchImpl = jest.fn().mockResolvedValue({ ok: true, status: 201 });
    expect(await forwardToTracking(visitor, { env: ENV, fetchImpl })).toEqual({ sent: true, status: 201 });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe('https://tracking.example.com/api/v1/public/site/leads');
    expect(init.method).toBe('POST');
    expect(init.headers['X-Site-Key']).toBe(ENV.TRACKING_SITE_KEY);
    expect(init.body).not.toContain(ENV.TRACKING_SITE_KEY);
    expect(url).not.toContain(ENV.TRACKING_SITE_KEY);
    expect(init.signal).toBeDefined();
  });

  it('never throws: a refusal, a network failure and a timeout all come back as a result, and the log has no personal data', async () => {
    const log = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(await forwardToTracking(visitor, { env: ENV, fetchImpl: jest.fn().mockResolvedValue({ ok: false, status: 401 }) })).toEqual({ sent: false, status: 401 });
    const boom = Object.assign(new Error('connect ECONNREFUSED 0901234567 Nguyễn'), { name: 'TypeError' });
    expect(await forwardToTracking(visitor, { env: ENV, fetchImpl: jest.fn().mockRejectedValue(boom) })).toEqual({ sent: false, reason: 'error' });
    const timeout = Object.assign(new Error('The operation was aborted'), { name: 'TimeoutError' });
    expect(await forwardToTracking(visitor, { env: ENV, fetchImpl: jest.fn().mockRejectedValue(timeout) })).toEqual({ sent: false, reason: 'error' });
    expect(await forwardToTracking({ ...visitor, email: '', phone: '' }, { env: ENV, fetchImpl: jest.fn() })).toEqual({ sent: false, reason: 'unusable' });
    const logged = JSON.stringify(log.mock.calls);
    expect(logged).not.toContain('0901234567');
    expect(logged).not.toContain('Nguyễn');
    expect(logged).not.toContain(ENV.TRACKING_SITE_KEY);
    log.mockRestore();
  });
});
