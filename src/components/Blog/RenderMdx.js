import React from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import MdxImage, { MdxImg } from './MdxImage';

const mdxComponents = {
  Image: MdxImage,
  img: MdxImg,
  // The page already has one H1 (the post title), so a "# heading" typed inside a post is a section heading.
  h1: props => <h2 {...props} />,
};

// Long-form reading typography for the dark "Futuristic 3D" theme
const CONTENT_CLASSES = [
  'prose prose-invert md:prose-lg max-w-none font-in',
  'prose-p:leading-[1.85] prose-p:text-foreground/85',
  'prose-headings:font-jakarta prose-headings:tracking-tight prose-headings:text-foreground prose-headings:scroll-mt-28',
  'prose-h2:mt-16 prose-h2:mb-6 prose-h2:border-t prose-h2:border-white/10 prose-h2:pt-10 prose-h2:text-3xl',
  'prose-h3:mt-10 prose-h3:text-primary-hover',
  'prose-strong:text-foreground',
  '[&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none',
  'prose-a:text-primary prose-a:no-underline prose-a:border-b prose-a:border-primary/40 hover:prose-a:border-primary hover:prose-a:text-primary-hover',
  'prose-blockquote:not-italic prose-blockquote:font-medium prose-blockquote:text-foreground prose-blockquote:border-l-2 prose-blockquote:border-primary prose-blockquote:bg-primary/[0.06] prose-blockquote:rounded-r-2xl prose-blockquote:py-2 prose-blockquote:px-6',
  'prose-li:marker:text-primary prose-li:leading-relaxed',
  'prose-code:rounded-md prose-code:bg-primary/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-primary-hover prose-code:before:content-none prose-code:after:content-none',
  'prose-pre:rounded-2xl prose-pre:border prose-pre:border-white/10 prose-pre:bg-black/40',
  'prose-img:mx-auto prose-img:rounded-3xl prose-img:border prose-img:border-white/10',
  'prose-hr:border-white/10',
  'prose-table:overflow-hidden prose-table:rounded-2xl prose-th:bg-primary/10 prose-th:px-4 prose-th:py-3 prose-th:text-primary prose-td:px-4 prose-td:py-3 prose-tr:border-white/10',
].join(' ');

const RenderMdx = ({ blog }) => {
  const content = blog?.content || blog?.body?.raw || '';

  if (!content) {
    return <div>Lỗi: Thiếu dữ liệu bài blog để render</div>;
  }

  return (
    <div className={CONTENT_CLASSES}>
      <MDXRemote
        source={content}
        components={mdxComponents}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
      />
    </div>
  );
};

export default RenderMdx;
