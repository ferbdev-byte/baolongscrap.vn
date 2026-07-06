import React from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import MdxImage from './MdxImage';

// Định nghĩa các component tùy chỉnh cho MDX
const mdxComponents = {
  Image: MdxImage,
};

// Định nghĩa biến chứa className để tái sử dụng và dễ bảo trì
const CONTENT_CLASSES = [
  'col-span-12 lg:col-span-8 font-in prose sm:prose-base md:prose-lg max-w-[70ch]',
  'prose-slate dark:prose-invert prose-h1:hidden',
  'prose-p:leading-[1.8] prose-p:text-slate-700 dark:prose-p:text-slate-300',
  'prose-headings:mt-12 prose-headings:mb-6 prose-headings:font-extrabold',
  'prose-blockquote:bg-accent/10 prose-blockquote:py-3 prose-blockquote:px-6 prose-blockquote:border-l-4 prose-blockquote:border-accent prose-blockquote:not-italic prose-blockquote:rounded-r-xl prose-blockquote:text-slate-700 dark:prose-blockquote:text-slate-300 dark:prose-blockquote:bg-accentDark/10 dark:prose-blockquote:border-accentDark',
  'prose-li:marker:text-accent dark:prose-li:marker:text-accentDark prose-li:leading-relaxed',
  'prose-a:text-blue-600 hover:prose-a:text-blue-800 dark:prose-a:text-blue-400 dark:hover:prose-a:text-blue-300 transition-colors',
  'prose-img:rounded-2xl prose-img:border prose-img:border-slate-200 dark:prose-img:border-slate-800 prose-img:shadow-md prose-img:mx-auto prose-img:my-8',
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
