import { allBlogs } from '.contentlayer/generated';
import BlogsClient from './BlogsClient';

export const metadata = {
  title: 'Quản lý bài viết | Admin',
};

export default function BlogsManagementPage() {
  // Bóc tách nội dung MDX nặng ra khỏi blogs, chỉ truyền siêu dữ liệu (metadata) sang Client
  const lightweightBlogs = allBlogs.map(blog => ({
    _id: blog._id,
    title: blog.title,
    description: blog.description,
    author: blog.author,
    publishedAt: blog.publishedAt,
    isPublished: blog.isPublished,
    _raw: {
      flattenedPath: blog._raw.flattenedPath
    }
  }));

  return <BlogsClient initialBlogs={lightweightBlogs} />;
}
