import { format } from 'date-fns';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const BlogLayoutThree = ({ blog }) => {
  return (
    <div className="group flex flex-col items-center bg-white h-full p-4 rounded-[2rem] border border-slate-100 shadow-sm hover:border-eco-200 hover:shadow-lg transition-all duration-300 cursor-pointer">
      <Link href={blog.url} className="h-full rounded-[1.5rem] overflow-hidden relative w-full">
        <Image
          src={blog.image.filePath.replace('../public', '')}
          placeholder="blur"
          blurDataURL={blog.image.blurhashDataUrl}
          alt={blog.title}
          width={blog.image.width}
          height={blog.image.height}
          className="aspect-[4/3] w-full h-full object-cover object-center group-hover:scale-105 transition-all ease duration-500 rounded-[1.5rem]"
          sizes="(max-width: 640px) 100vw,(max-width: 1024px) 50vw, 33vw"
        />

        {/* Overlay effect on hover */}
        <div className="absolute inset-0 bg-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[1.5rem]" />

        {/* Read more indicator */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white rounded-full p-2.5 shadow-md text-eco-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </Link>

      {/* Content section */}
      <div className="flex flex-col w-full px-2 pt-6 pb-2 space-y-3">
        <span className="uppercase text-eco-600 font-bold text-xs sm:text-sm tracking-wider">
          {blog.tags[0]}
        </span>

        <Link href={blog.url} className="inline-block">
          <h2 className="font-black capitalize text-lg sm:text-xl text-slate-900 group-hover:text-eco-700 transition-colors duration-300 line-clamp-2 leading-snug">
            {blog.title}
          </h2>
        </Link>

        <span className="capitalize text-slate-500 font-medium text-sm pt-2 border-t border-slate-100">
          {format(new Date(blog.publishedAt), 'MMMM dd, yyyy')}
        </span>
      </div>
    </div>
  );
};

export default BlogLayoutThree;
