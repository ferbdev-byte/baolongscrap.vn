import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const BlogLayoutThree = ({ blog }) => {
  return (
    <div className="group flex flex-col bg-white h-full rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden hover:-translate-y-1">
      <Link href={blog.url} className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src={blog.image.filePath.replace('../public', '')}
          {...(blog.image.blurhashDataUrl
            ? { placeholder: 'blur', blurDataURL: blog.image.blurhashDataUrl }
            : {})}
          alt={blog.title}
          fill
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          sizes="(max-width: 640px) 100vw,(max-width: 1024px) 50vw, 33vw"
        />

        {/* Overlay effect on hover */}
        <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </Link>

      {/* Content section */}
      <div className="flex flex-col flex-grow px-6 py-6">
        <span className="uppercase text-eco-600 font-bold text-xs tracking-wider mb-3">
          {blog.tags[0]}
        </span>

        <Link href={blog.url} className="inline-block mb-3">
          <h2 className="font-bold capitalize text-lg sm:text-xl text-slate-900 group-hover:text-eco-600 transition-colors duration-300 line-clamp-2 leading-snug">
            {blog.title}
          </h2>
        </Link>

        <div className="flex-grow"></div>

        <div className="flex items-center text-slate-500 font-medium text-sm pt-4 mt-auto border-t border-slate-100">
          <time dateTime={blog.publishedAt}>
            {format(new Date(blog.publishedAt), 'dd/MM/yyyy')}
          </time>
          <span className="mx-2 text-slate-300">•</span>
          <span>
            {blog.readingTime?.text?.replace('read', 'đọc').replace('min', 'phút') || '3 phút đọc'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BlogLayoutThree;
