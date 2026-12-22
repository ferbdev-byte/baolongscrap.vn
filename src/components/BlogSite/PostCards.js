import Image from 'next/image';
import Link from 'next/link';
import { format, parseISO } from 'date-fns';

/**
 * Posts as cards in a ruled grid (3, 2 or 1 a row): cover, date, title, one line of description.
 * `heading` is the level of the card titles under the page's headings; `priority` loads the first cover at once.
 */
export default function PostCards({ posts, heading: Title = 'h2', priority = false }) {
  if (posts.length === 0) return <p className="bv-rong">Chưa có bài viết nào.</p>;

  return (
    <ul className="bv-luoi">
      {posts.map((post, i) => (
        <li key={post._id}>
          <Image
            src={post.image.filePath.replace('../public', '')}
            width={post.image.width}
            height={post.image.height}
            alt={post.title}
            sizes="(max-width: 560px) 100vw, (max-width: 1080px) 50vw, 33vw"
            priority={priority && i === 0}
          />
          {/* formatted on the server: the browser never renders a date itself */}
          <time dateTime={post.publishedAt}>
            {format(parseISO(post.publishedAt), 'dd/MM/yyyy')}
          </time>
          <Title>
            <Link href={post.url}>{post.title}</Link>
          </Title>
          <p>{post.description}</p>
        </li>
      ))}
    </ul>
  );
}
