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
