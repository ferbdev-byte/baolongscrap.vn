/**
 * Blog posts and the market-price list are edited in the tracking system (this site's admin). The site reads them from there and
 * keeps its own Supabase as the fallback, so a sleeping, slow or broken tracking server can never blank the blog.
 * Off unless TRACKING_CONTENT=1 and TRACKING_API_URL and TRACKING_SITE_KEY are all set (turn it off by removing TRACKING_CONTENT).
 * It never throws, and it logs only an error name: never the key, never an article.
 */
export function trackingContentEnabled(env = process.env) {
  return env.TRACKING_CONTENT === '1' && !!env.TRACKING_API_URL && !!env.TRACKING_SITE_KEY;
}

/** A tracking post in the shape of the Supabase `blogs` row, so everything downstream of getAllBlogs stays as it was. */
export function postToBlogRow(post) {
  return {
    id: post.id,
    title: post.title,
    slug: post.slug,
    description: post.description || '',
    content: post.content,
    image: post.image || null,
    author: post.author,
    tags: Array.isArray(post.tags) ? post.tags : [],
    is_published: true, // tracking only ever sends published posts
    published_at: post.publishedAt,
    created_at: post.createdAt,
    updated_at: post.updatedAt,
  };
}

/**
 * The published posts and the active price lines, or null when tracking is off or did not answer properly.
 * The wait is long on purpose: the free tracking server needs up to a minute to wake, and a page is rebuilt in the background
 * (visitors keep getting the cached page), so waiting is cheap; after that the old source is used.
 */
export async function fetchTrackingContent({ env = process.env, fetchImpl = globalThis.fetch, timeoutMs = 20000 } = {}) {
  if (!trackingContentEnabled(env)) return null;
  try {
    const response = await fetchImpl(`${String(env.TRACKING_API_URL).replace(/\/+$/, '')}/api/v1/public/site/content`, {
      headers: { 'X-Site-Key': env.TRACKING_SITE_KEY },
      signal: AbortSignal.timeout(timeoutMs),
      // Next's data cache: the same answer is reused for 5 minutes, which is also how fast an edit in tracking reaches the site
      next: { revalidate: 300 },
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || !Array.isArray(data.posts) || !Array.isArray(data.prices)) return null;
    return { posts: data.posts.map(postToBlogRow), prices: data.prices };
  } catch (error) {
    console.error('Tracking content failed:', error && error.name ? error.name : 'error');
    return null;
  }
}

const STATUS_FOR_SITE = { RECEIVED: 'received', PROCESSING: 'processing', DESTROYED: 'destroyed', COMPLETED: 'completed' };

/**
 * A document-destruction job in the shape the lookup API has always answered with (old status words, snake_case).
 * The client's name is NOT part of it: tracking does not send it, so a code alone never reveals who the customer is.
 */
export function jobToTracking(job) {
  return {
    tracking_code: job.code,
    service_type: job.serviceType,
    status: STATUS_FOR_SITE[job.status] || 'received',
    video_url: job.videoUrl || null,
    certificate_url: job.certificateUrl || null,
    created_at: job.createdAt,
    updated_at: job.updatedAt,
  };
}

/**
 * Asks tracking about one code. null = switched off (use the old source); { found:true, job }, { found:false }, or { error:true }
 * when tracking could not answer. A code made in tracking exists only there, so an error is never answered from the old source:
 * the caller tells the customer to try again (the free tracking server needs up to a minute to wake).
 */
export async function fetchTrackingLookup(code, { env = process.env, fetchImpl = globalThis.fetch, timeoutMs = 25000 } = {}) {
  if (!trackingContentEnabled(env)) return null;
  try {
    const response = await fetchImpl(`${String(env.TRACKING_API_URL).replace(/\/+$/, '')}/api/v1/public/site/destruction/${encodeURIComponent(String(code).trim().slice(0, 40))}`, {
      headers: { 'X-Site-Key': env.TRACKING_SITE_KEY },
      signal: AbortSignal.timeout(timeoutMs),
      cache: 'no-store',
    });
    if (!response.ok) return { error: true };
    const data = await response.json();
    if (data && data.found === true && data.job) return { found: true, job: data.job };
    if (data && data.found === false) return { found: false };
    return { error: true };
  } catch (error) {
    console.error('Tracking lookup failed:', error && error.name ? error.name : 'error');
    return { error: true };
  }
}
