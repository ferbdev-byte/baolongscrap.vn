import { BriefcaseBusiness, House, MessageSquareText, Newspaper } from "lucide-react";
import { AnimationRoutes, App, BottomNavigation, Route, SnackbarProvider, useLocation, useNavigate, ZMPRouter } from "zmp-ui";

import BlogPage from "@/pages/blog";
import BlogDetailPage from "@/pages/blog-detail";
import CareersPage from "@/pages/careers";
import ContactPage from "@/pages/contact";
import HomePage from "@/pages/index";

const TABS = [
  { path: "/", label: "Trang chủ", Icon: House },
  { path: "/blog", label: "Tin tức", Icon: Newspaper },
  { path: "/careers", label: "Tuyển dụng", Icon: BriefcaseBusiness },
  { path: "/contact", label: "Báo giá", Icon: MessageSquareText },
];

function Tabs() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!TABS.some(t => t.path === pathname)) return null; // hidden on blog detail
  return (
    <BottomNavigation fixed activeKey={pathname} onChange={key => navigate(key, { animate: false })}>
      {TABS.map(({ path, label, Icon }) => (
        <BottomNavigation.Item key={path} itemKey={path} label={label} icon={<Icon size={22} strokeWidth={1.75} />} />
      ))}
    </BottomNavigation>
  );
}

// The website is dark-only, so the Mini App forces ZaUI's dark theme too.
const Layout = () => (
  <App theme="dark">
    <SnackbarProvider>
      <ZMPRouter>
        <AnimationRoutes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </AnimationRoutes>
        <Tabs />
      </ZMPRouter>
    </SnackbarProvider>
  </App>
);
export default Layout;
