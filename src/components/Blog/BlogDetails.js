import { format, parseISO } from 'date-fns';
import Link from 'next/link';
import React from 'react';
import { slug } from 'github-slugger';
import ViewCounter from './Analytics/ViewCounter';
import LikeButton from './Analytics/LikeButton';
import ShareButtons from './Analytics/ShareButtons';

const BlogDetails = ({ blog, slug: blogSlug }) => {
  return (
    <div className="space-y-4">
      {/* Main details bar */}
      <div className="px-2  md:px-10 bg-accent dark:bg-accentDark text-light dark:text-dark py-2 flex items-center justify-around flex-wrap text-lg sm:text-xl font-medium mx-5  md:mx-10 rounded-lg">
        <time className="m-3">{format(parseISO(blog.publishedAt), 'LLLL d, yyyy')}</time>
        <span className="m-3">
          <ViewCounter slug={blogSlug} title={blog.title} />
        </span>
        <div className="m-3">{blog.readingTime.text}</div>
        <Link href={`/categories/${slug(blog.tags[0])}`} className="m-3">
          #{blog.tags[0]}
        </Link>
      </div>

      {/* Engagement section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 md:px-10">
        <LikeButton slug={blogSlug} />
        <ShareButtons slug={blogSlug} title={blog.title} description={blog.description} />
      </div>
    </div>
  );
};

export default BlogDetails;
