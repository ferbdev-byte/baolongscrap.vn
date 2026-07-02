import React from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import MdxImage from './MdxImage';

// Định nghĩa các component tùy chỉnh cho MDX
const mdxComponents = {
  Image: MdxImage,
};

// Định nghĩa biến chứa className để tái sử dụng và dễ bảo trì
const CONTENT_CLASSES = [
  'col-span-12 lg:col-span-8 font-in prose sm:prose-base md:prose-lg max-w-max',
  'prose-blockquote:bg-accent/20 prose-blockquote:p-2 prose-blockquote:px-6 prose-blockquote:border-accent prose-blockquote:not-italic prose-blockquote:rounded-r-lg',
  'prose-li:marker:text-accent',
  'dark:prose-invert dark:prose-blockquote:border-accentDark dark:prose-blockquote:bg-accentDark/20 dark:prose-li:marker:text-accentDark',
  'first-letter:text-3xl sm:first-letter:text-5xl',
].join(' ');

const RenderMdx = ({ blog }) => {
  const content = blog?.content || blog?.body?.raw || '';

  if (!content) {
    return <div>Lỗi: Thiếu dữ liệu bài blog để render</div>;
  }

  return (
    // Container chính chứa nội dung MDX của bài blog
    <div className={CONTENT_CLASSES}>
      {/* Render nội dung MDX với các component tùy chỉnh */}
      <MDXRemote source={content} components={mdxComponents} />
    </div>
  );
};

export default RenderMdx;
