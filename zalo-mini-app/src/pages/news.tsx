import { useEffect, useState } from "react";
import { BriefcaseBusiness, ChevronRight } from "lucide-react";
import { Box, Header, List, Page, Spinner, Tabs, Text, useLocation, useNavigate } from "zmp-ui";

import { JOBS } from "@/data/jobs";
import { absUrl, Blog, formatDate, getBlogs } from "@/lib/api";

function Posts() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<Blog[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    getBlogs().then(setBlogs).catch(() => setError(true));
  }, []);

  if (error) return <Text className="text-muted p-4 text-center">Không tải được bài viết. Vui lòng thử lại sau.</Text>;
  if (!blogs)
    return (
      <Box className="flex justify-center py-10">
        <Spinner />
      </Box>
    );
  if (!blogs.length) return <Text className="text-muted p-4 text-center">Chưa có bài viết.</Text>;
  return (
    <Box className="section-list">
      {blogs.map(b => (
        <button key={b.id} className="post-row pressable" onClick={() => navigate(`/news/${b.slug}`)}>
          <img src={absUrl(b.image)} alt="" className="thumb" loading="lazy" />
          <span className="min-w-0 flex-1">
            <Text size="small" className="line-clamp-2 font-medium">
              {b.title}
            </Text>
            <Text size="xxSmall" className="text-muted mt-1">
              {formatDate(b.published_at || b.created_at)}
            </Text>
          </span>
        </button>
      ))}
    </Box>
  );
}

function Jobs() {
  const navigate = useNavigate();
  return (
    <Box className="section-list">
      <List>
        {JOBS.map(j => (
          <List.Item
            key={j.id}
            prefix={<BriefcaseBusiness size={20} className="text-primary" />}
            title={j.title}
            subTitle={`${j.department} · ${j.location} · ${j.type}`}
            suffix={<ChevronRight size={20} className="text-muted" />}
            onClick={() => navigate(`/jobs/${j.id}`)}
          />
        ))}
      </List>
    </Box>
  );
}

export default function NewsPage() {
  return (
    <Page className="page">
      <Header title="Tin tức" showBackIcon={false} />
      <Tabs id="news-tabs" defaultActiveKey={(useLocation().state as { tab?: string } | null)?.tab ?? "posts"}>
        <Tabs.Tab key="posts" label="Bài viết">
          <Posts />
        </Tabs.Tab>
        <Tabs.Tab key="jobs" label="Tuyển dụng">
          <Jobs />
        </Tabs.Tab>
      </Tabs>
    </Page>
  );
}
