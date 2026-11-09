import React from 'react';
import Tag from '../Elements/Tag';
import Link from 'next/link';
import Image from 'next/image';
import { slug } from 'github-slugger';

const BlogLayoutOne = ({ blog }) => {
  return (
    <div className="group relative inline-block overflow-hidden rounded-[2rem] h-full w-full cursor-pointer transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-slate-200">
      {/* Gradient overlay */}
      <div className="absolute top-0 left-0 bottom-0 right-0 h-full bg-gradient-to-b from-transparent from-30% to-slate-900/90 rounded-[2rem] z-10" />

      {/* Subtle border effect */}
      <div className="absolute inset-0 rounded-[2rem] border border-border group-hover:border-primary/30 transition-colors duration-500 z-20 pointer-events-none" />

      <Image
        src={blog.image.filePath.replace('../public', '')}
        {...(blog.image.blurhashDataUrl
          ? { placeholder: 'blur', blurDataURL: blog.image.blurhashDataUrl }
          : {})}
        alt={blog.title}
        width={blog.image.width}
        height={blog.image.height}
        className="w-full h-full object-center object-cover rounded-[2rem] group-hover:scale-105 transition-all ease duration-700"
        sizes="(max-width: 1180px) 100vw, 50vw"
      />

      <div className="w-full absolute bottom-0 p-6 sm:p-10 z-30 transform transition-all duration-500">
        <Tag
          link={`/categories/${slug(blog.tags[0])}`}
          name={blog.tags[0]}
          className="px-6 text-xs sm:text-sm py-2 !border-none bg-card text-foreground font-bold shadow-sm hover:bg-primary-soft hover:text-primary transition-all duration-300"
        />
        <Link href={blog.url} className="mt-6 block">
          <h2 className="font-black capitalize text-xl sm:text-2xl md:text-3xl text-white mt-4 group-hover:text-eco-300 transition-colors duration-300 leading-tight">
            {blog.title}
          </h2>
        </Link>
      </div>
    </div>
  );
};

export default BlogLayoutOne;
