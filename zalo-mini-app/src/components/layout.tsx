import { CirclePlus, House, ListChecks, Newspaper } from "lucide-react";
import { getSystemInfo } from "zmp-sdk";
import { AnimationRoutes, App, BottomNavigation, Route, SnackbarProvider, useLocation, useNavigate, ZMPRouter } from "zmp-ui";
import { AppProps } from "zmp-ui/app";

import BlogDetailPage from "@/pages/blog-detail";
import HomePage from "@/pages/home";
import JobPage from "@/pages/job";
import MaterialsPage from "@/pages/materials";
import NewsPage from "@/pages/news";
import RequestPage from "@/pages/request";

const TABS = [
  { path: "/", label: "Trang chủ", Icon: House },
  { path: "/materials", label: "Thu mua", Icon: ListChecks },
  { path: "/request", label: "Bán ngay", Icon: CirclePlus },
  { path: "/news", label: "Tin tức", Icon: Newspaper },
];

function Tabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!TABS.some(t => t.path === pathname)) return null; // hidden on detail screens
  return (
    <BottomNavigation fixed activeKey={pathname} onChange={key => navigate(key, { animate: false })}>
      {TABS.map(({ path, label, Icon }) => (
        <BottomNavigation.Item key={path} itemKey={path} label={label} icon={<Icon size={24} strokeWidth={1.75} />} />
      ))}
    </BottomNavigation>
  );
}

const Layout = () => (
  <App theme={getSystemInfo().zaloTheme as AppProps["theme"]}>
    <SnackbarProvider>
      <ZMPRouter>
        <AnimationRoutes>
          <Route path="/" element={<HomePage />} />
          <Route path="/materials" element={<MaterialsPage />} />
          <Route path="/request" element={<RequestPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<BlogDetailPage />} />
          <Route path="/jobs/:id" element={<JobPage />} />
        </AnimationRoutes>
        <Tabs />
      </ZMPRouter>
    </SnackbarProvider>
  </App>
);
export default Layout;
