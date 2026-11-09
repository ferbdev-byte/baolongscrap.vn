import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import { Box, Button, Spinner, Text, useParams } from "zmp-ui";

import HeroPage from "@/components/hero-page";

import { absUrl, Blog, formatDate, getBlog } from "@/lib/api";
import { share } from "@/lib/zalo";

export default function BlogDetailPage() {
  const { slug = "" } = useParams();
  const [blog, setBlog] = useState<Blog | null | undefined>(undefined);

  useEffect(() => {
    getBlog(slug)
      .then(b => setBlog(b ?? null))
      .catch(() => setBlog(null));
  }, [slug]);

  return (
    <HeroPage title="Bài viết" back>
      {blog === undefined && (
        <Box className="flex justify-center py-10">
          <Spinner />
        </Box>
      )}
      {blog === null && <Text className="text-muted p-4 text-center">Không tìm thấy bài viết.</Text>}
      {blog && (
        <Box className="section space-y-3">
          <img src={absUrl(blog.image)} alt="" className="w-full rounded-lg" />
          <Text.Title size="large">{blog.title}</Text.Title>
          <Text size="xSmall" className="text-muted">
            {formatDate(blog.published_at || blog.created_at)}
          </Text>
          {/* react-markdown does not render raw HTML, so post content cannot inject markup */}
          <div className="prose">
            <Markdown urlTransform={url => (url.startsWith("/") ? absUrl(url) : url)}>{blog.content || ""}</Markdown>
          </div>
          <Button fullWidth variant="secondary" onClick={() => share(blog.title, blog.description || "", absUrl(blog.image), `/news/${blog.slug}`)}>
            Chia sẻ bài viết
          </Button>
        </Box>
      )}
    </HeroPage>
  );
}
