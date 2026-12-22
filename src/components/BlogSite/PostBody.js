import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

// The MDX pipeline of Blog/RenderMdx (remark-gfm, rehype-slug), so every heading keeps its id and anchor links still land.
// The look comes from blog.css instead of the dark prose classes, and images have no 3D tilt (framer-motion).
const components = {
  // the page already has its one H1, the post title, so a "# heading" typed in a post is a section heading
  h1: props => <h2 {...props} />,
  Image: ({ alt, ...props }) => <Image alt={alt || ''} {...props} />,
  // eslint-disable-next-line @next/next/no-img-element -- markdown images carry no size for next/image
  img: ({ alt, ...props }) => <img alt={alt || ''} loading="lazy" {...props} />,
  // a wide table scrolls inside the column instead of widening the page
  table: props => (
    <div className="bv-bang">
      <table {...props} />
    </div>
  ),
};

const options = { mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } };

export default function PostBody({ blog }) {
  const content = blog?.content || blog?.body?.raw || '';
  if (!content) return <p>Bài viết này chưa có nội dung.</p>;

  return (
    <div className="bv-noi">
      <MDXRemote source={content} components={components} options={options} />
    </div>
  );
}
