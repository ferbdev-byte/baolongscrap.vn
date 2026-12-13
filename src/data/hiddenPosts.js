// Posts the site does not show: not in the blog list, post pages, related posts, sitemap or rss, whatever the source.
// Each one answers a 301 to `to` (next.config.js builds the redirects from this list). Delete a line to show the post again.
// prettier-ignore
const HIDDEN_POSTS = [
  { slug: 'hotel-anhdao', to: '/thu-mua-pha-do-thanh-ly-an-giang', reason: 'one demolition job, not a service page' },
  { slug: 'phu-pham-nong-nghiep', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'phu-pham-nong-nghiep-vietnam', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'phu-pham-xo-dua', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'phu-pham-nong-nghiep-vo-trau', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'tieu-huy-thuoc-va-duoc-pham-het-han', to: '/tieu-huy-tai-lieu-an-giang', reason: 'medicine destruction may need a licence the company may not hold' },
];

const isHiddenPost = slug => HIDDEN_POSTS.some(post => post.slug === slug);

module.exports = { HIDDEN_POSTS, isHiddenPost };
