import { getSystemInfo } from "zmp-sdk";
import { AnimationRoutes, App, BottomNavigation, Icon, Route, SnackbarProvider, useLocation, useNavigate, ZMPRouter } from "zmp-ui";
import { AppProps } from "zmp-ui/app";

import BlogDetailPage from "@/pages/blog-detail";
import HomePage from "@/pages/home";
import JobPage from "@/pages/job";
import MaterialsPage from "@/pages/materials";
import NewsPage from "@/pages/news";
import RequestPage from "@/pages/request";

const TABS = [
  { path: "/", label: "Trang chủ", icon: "zi-home" },
  { path: "/materials", label: "Thu mua", icon: "zi-list-1" },
  { path: "/request", label: "Bán ngay", icon: "zi-plus-circle" },
  { path: "/news", label: "Tin tức", icon: "zi-note" },
] as const;

function Tabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!TABS.some(t => t.path === pathname)) return null; // hidden on detail screens
  return (
    <BottomNavigation fixed activeKey={pathname} onChange={key => navigate(key, { animate: false })}>
      {TABS.map(t => (
        <BottomNavigation.Item key={t.path} itemKey={t.path} label={t.label} icon={<Icon icon={t.icon} />} />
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
