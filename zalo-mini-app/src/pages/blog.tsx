import { useEffect, useState } from "react";
import { Header, Page, Spinner, useNavigate } from "zmp-ui";

import { absUrl, Blog, getBlogs } from "@/lib/api";

export const formatDate = (d?: string | null) => (d ? new Date(d).toLocaleDateString("vi-VN") : "");

export default function BlogPage() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getBlogs().then(setBlogs).catch(() => setError(true));
  }, []);

  return (
    <Page className="page space-y-4">
      <Header title="Tin tức" showBackIcon={false} />
      <div className="pt-12" />
      {error && <p className="text-center text-sm text-muted-foreground">Không tải được bài viết. Vui lòng thử lại sau.</p>}
      {!blogs && !error && (
        <div className="flex justify-center py-10">
          <Spinner />
        </div>
      )}
      {blogs?.length === 0 && <p className="text-center text-sm text-muted-foreground">Chưa có bài viết.</p>}
      {blogs?.map(b => (
        <button key={b.id} className="glass block w-full overflow-hidden text-left" onClick={() => navigate(`/blog/${b.slug}`)}>
          <img src={absUrl(b.image)} alt="" className="aspect-[1200/630] w-full object-cover" loading="lazy" />
          <div className="space-y-1 p-4">
            <div className="text-xs text-primary">{formatDate(b.published_at || b.created_at)}</div>
            <h2 className="font-semibold leading-snug">{b.title}</h2>
            {b.description && <p className="line-clamp-2 text-sm text-muted-foreground">{b.description}</p>}
          </div>
        </button>
      ))}
    </Page>
  );
}
