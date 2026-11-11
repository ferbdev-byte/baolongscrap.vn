import { sortBlogs } from '@/src/utils';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LivingPhoto from '../Three/LivingPhotoLazy';
import Tag from '../Elements/Tag';
import { slug } from 'github-slugger';
import { format } from 'date-fns';

const FeaturedPosts = ({ blogs }) => {
  const sortedBlogs = sortBlogs(blogs);
  if (!sortedBlogs || sortedBlogs.length === 0) return null;
  const featuredBlog = sortedBlogs[0];

  return (
    <section className="w-full mt-16 md:mt-24 px-5 sm:px-10 md:px-24 sxl:px-32 flex flex-col items-center justify-center max-w-[1600px] mx-auto">
      <h2 className="w-full inline-block font-black capitalize text-2xl md:text-4xl text-foreground mb-10 tracking-tight">
        Bài Viết Mới Nhất
      </h2>

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
        {/* Left Column: Image */}
        <div className="lg:col-span-7 relative w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group border border-border">
          <Link href={featuredBlog.url}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 pointer-events-none" />
            <Image
              src={featuredBlog.image.filePath.replace('../public', '')}
              {...(featuredBlog.image.blurhashDataUrl
                ? { placeholder: 'blur', blurDataURL: featuredBlog.image.blurhashDataUrl }
                : {})}
              alt={featuredBlog.title}
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <LivingPhoto src={featuredBlog.image.filePath.replace('../public', '')} />
          </Link>
        </div>

        {/* Right Column: Info */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="mb-6 inline-block">
            <Tag
              name={featuredBlog.tags[0]}
              link={`/categories/${slug(featuredBlog.tags[0])}`}
              className="px-4 text-xs md:text-sm font-bold uppercase tracking-wider py-1.5"
            />
          </div>
          <Link href={featuredBlog.url}>
            <h3 className="font-black capitalize text-foreground hover:text-primary transition-colors duration-300 text-3xl md:text-4xl leading-tight md:leading-tight mb-4">
              {featuredBlog.title}
            </h3>
          </Link>

          <p className="text-base md:text-lg text-muted-foreground mb-6 font-medium line-clamp-3">
            {featuredBlog.description}
          </p>

          <div className="flex items-center gap-4 text-sm md:text-base font-bold text-muted-foreground">
            <time dateTime={featuredBlog.publishedAt}>
              {format(new Date(featuredBlog.publishedAt), 'dd/MM/yyyy')}
            </time>
            <span className="text-slate-300 text-lg leading-none">•</span>
            <span>
              {featuredBlog.readingTime?.text?.replace('read', 'đọc').replace('min', 'phút') ||
                '3 phút đọc'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;
