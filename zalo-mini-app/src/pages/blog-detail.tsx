import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { Share2 } from "lucide-react";
import { Header, Page, Spinner, useParams } from "zmp-ui";

import Actions from "@/components/actions";
import { absUrl, Blog, getBlog } from "@/lib/api";
import { share } from "@/lib/zalo";
import { formatDate } from "./blog";

export default function BlogDetailPage() {
  const { slug = "" } = useParams();
  const [blog, setBlog] = useState<Blog | null | undefined>(undefined);

  useEffect(() => {
    getBlog(slug)
      .then(b => setBlog(b ?? null))
      .catch(() => setBlog(null));
  }, [slug]);

  return (
    <Page className="page space-y-4">
      <Header title="Tin tức" />
      <div className="pt-12" />
      {blog === undefined && (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      )}
      {blog === null && <p className="text-center text-sm text-muted-foreground">Không tìm thấy bài viết.</p>}
      {blog && (
        <article className="space-y-4">
          <img src={absUrl(blog.image)} alt="" className="aspect-[1200/630] w-full rounded-2xl object-cover" />
          <div className="text-xs text-primary">
            {formatDate(blog.published_at || blog.created_at)} · {blog.author || "Admin"}
          </div>
          <h1 className="text-2xl font-extrabold leading-tight">{blog.title}</h1>
          <button className="btn btn-outline" onClick={() => share(blog.title, blog.description || "", absUrl(blog.image), `/blog/${blog.slug}`)}>
            <Share2 size={18} /> Chia sẻ
          </button>
          {/* react-markdown does not render raw HTML, so post content cannot inject markup */}
          <div className="prose">
            <Markdown urlTransform={url => (url.startsWith("/") ? absUrl(url) : url)}>{blog.content || ""}</Markdown>
          </div>
        </article>
      )}
      <Actions />
    </Page>
  );
}
