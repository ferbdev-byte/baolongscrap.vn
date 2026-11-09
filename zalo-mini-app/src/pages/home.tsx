import { useEffect, useState } from "react";
import { BriefcaseBusiness, FileLock2, LayoutGrid, Newspaper, Phone, Send } from "lucide-react";
import { Box, Swiper, Text, useNavigate } from "zmp-ui";

import HeroPage from "@/components/hero-page";
import OACard from "@/components/oa-card";
import { BANNERS, PARTNERS, SERVICES, STATS } from "@/data/site";
import { absUrl, Blog, formatDate, getBlogs } from "@/lib/api";
import { callHotline } from "@/lib/zalo";

const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Section({ title, more, children }: { title: string; more?: () => void; children: React.ReactNode }) {
  return (
    <Box className="space-y-3">
      <Box className="flex items-center justify-between px-1">
        <Text.Title size="normal">{title}</Text.Title>
        {more && (
          <button className="pressable text-muted min-h-[44px] px-1 text-sm" onClick={more}>
            Xem thêm
          </button>
        )}
      </Box>
      {children}
    </Box>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [latest, setLatest] = useState<Blog | null>(null);

  useEffect(() => {
    getBlogs()
      .then(b => setLatest(b[0] ?? null))
      .catch(() => setLatest(null));
  }, []);

  const shortcuts = [
    { Icon: LayoutGrid, label: "Thu mua", onClick: () => navigate("/materials") },
    { Icon: Send, label: "Báo giá", onClick: () => navigate("/request") },
    { Icon: FileLock2, label: "Tiêu hủy", onClick: () => navigate("/request", { state: { material: "Tài liệu mật" } }) },
    { Icon: Newspaper, label: "Tin tức", onClick: () => navigate("/news") },
    { Icon: BriefcaseBusiness, label: "Tuyển dụng", onClick: () => navigate("/news", { state: { tab: "jobs" } }) },
    { Icon: Phone, label: "Gọi hotline", onClick: callHotline },
  ];

  const grid = (
    <Box className="grid grid-cols-3 gap-y-4">
      {shortcuts.map(({ Icon, label, onClick }) => (
        <button key={label} className="shortcut pressable" onClick={onClick}>
          <span className="shortcut-icon">
            <Icon size={28} strokeWidth={1.75} />
          </span>
          <Text size="small" className="font-medium">
            {label}
          </Text>
        </button>
      ))}
    </Box>
  );

  return (
    <HeroPage card={grid}>
      <OACard />

      <Swiper autoplay={!reducedMotion} loop dots duration={5000} className="banner">
        {BANNERS.map(b => (
          <Swiper.Slide key={b.title}>
            <button className="banner-slide" onClick={() => navigate("/request", { state: { material: b.material } })}>
              <img src={b.image} alt="" />
              <span className="banner-text">
                <strong>{b.title}</strong>
                <span>{b.sub}</span>
              </span>
            </button>
          </Swiper.Slide>
        ))}
      </Swiper>

      <Section title="Dịch vụ" more={() => navigate("/materials")}>
        {SERVICES.map(s => (
          <Box key={s.kicker} className="service-card">
            <img src={s.image} alt="" className="service-img" loading="lazy" />
            <Box className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-3">
              <Box>
                <Text size="xSmall" className="text-muted">
                  {s.kicker}
                </Text>
                <Text className="text-primary font-bold leading-snug">{s.title}</Text>
                <Text size="xSmall" className="text-muted mt-1">
                  {s.note}
                </Text>
              </Box>
              <button className="pill-btn self-end" onClick={() => navigate("/request", { state: { material: s.material } })}>
                Báo giá
              </button>
            </Box>
          </Box>
        ))}
      </Section>

      {latest && (
        <Section title="Tin tức" more={() => navigate("/news")}>
          <button className="news-card pressable" onClick={() => navigate(`/news/${latest.slug}`)}>
            <img src={absUrl(latest.image)} alt="" loading="lazy" />
            <Box className="space-y-1 p-3 text-left">
              <Text className="text-primary line-clamp-2 font-bold">{latest.title}</Text>
              <Text size="xSmall" className="text-muted">
                {formatDate(latest.published_at || latest.created_at)}
              </Text>
            </Box>
          </button>
        </Section>
      )}

      <Section title="Khách hàng & đối tác">
        <Box className="stats">
          {STATS.map(s => (
            <Box key={s.label} className="text-center">
              <Text.Title size="large" className="text-primary">
                {s.value}
              </Text.Title>
              <Text size="xSmall" className="text-muted">
                {s.label}
              </Text>
            </Box>
          ))}
        </Box>
        <Box className="grid grid-cols-4 gap-3 px-1">
          {PARTNERS.map(p => (
            <Box key={p.name} className="partner">
              <img src={p.logo} alt={p.name} loading="lazy" />
            </Box>
          ))}
        </Box>
      </Section>
    </HeroPage>
  );
}
