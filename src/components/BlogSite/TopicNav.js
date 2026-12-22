import Link from 'next/link';
import { slug } from 'github-slugger';

/** One link per topic (the tags of the published posts, as /categories/<slug>); the topic being shown is marked. */
export default function TopicNav({ posts, current }) {
  const topics = new Map();
  posts
    .filter(post => post.isPublished)
    .forEach(post =>
      post.tags.forEach(tag => {
        if (slug(tag) !== 'all' && !topics.has(slug(tag))) topics.set(slug(tag), tag);
      })
    );
  if (topics.size === 0) return null;

  const here = key => (key === current ? 'page' : undefined);
  return (
    <nav className="bv-chude" aria-label="Chủ đề">
      <span>Chủ đề:</span>
      <Link href="/blog" aria-current={here('all')}>
        Tất cả
      </Link>
      {[...topics]
        .sort(([a], [b]) => a.localeCompare(b, 'vi'))
        .map(([key, tag]) => (
          <Link key={key} href={`/categories/${key}`} aria-current={here(key)}>
            {tag.replace(/-/g, ' ')}
          </Link>
        ))}
    </nav>
  );
}
