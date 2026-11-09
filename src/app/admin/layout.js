'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/src/lib/supabase/client';
import {
  LayoutDashboard,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
  User,
  Shield,
  ExternalLink,
  Search,
  SquarePen,
  Newspaper,
  ChartLine,
  MessageSquareText,
  Inbox,
  BadgeDollarSign,
  ScanSearch,
  Route,
  CalendarCheck2,
  UsersRound,
  Settings2,
} from 'lucide-react';
import Link from 'next/link';
import { Toaster } from 'react-hot-toast';
import { cx } from '@/src/utils';
import NotificationsPanel from '@/src/components/admin/NotificationsPanel';
import CommandPalette from '@/src/components/admin/CommandPalette';

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();

  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  // Counts come from <NotificationsPanel> (realtime), shared with the sidebar badges
  const [pendingCommentsCount, setPendingCommentsCount] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Ctrl/Cmd+K opens the command palette
  useEffect(() => {
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      let currentUser = session?.user || null;

      if (currentUser) {
        // Fetch user role
        const { data: roleData } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', currentUser.id)
          .single();

        currentUser = {
          ...currentUser,
          role:
            roleData?.role ||
            (currentUser.email === 'admin@baolongscrap.vn' ? 'admin' : 'employee'),
        };
      }

      setUser(currentUser);
      setLoading(false);
    };

    getUser();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const navigation = [
    {
      name: 'Dashboard',
      href: '/admin',
      icon: LayoutDashboard,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Blog Posts',
      href: '/admin/blogs',
      icon: Newspaper,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Blog Analytics',
      href: '/admin/blogs/analytics',
      icon: ChartLine,
      badge: null,
      roles: ['admin'], // Chỉ admin xem thống kê
    },
    {
      name: 'Blog Comments',
      href: '/admin/blogs/comments',
      icon: MessageSquareText,
      badge: pendingCommentsCount > 0 ? pendingCommentsCount.toString() : null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Contact Messages',
      href: '/admin/contacts',
      icon: Inbox,
      badge: unreadCount > 0 ? unreadCount.toString() : null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Bảng Giá Nội Bộ',
      href: '/admin/prices',
      icon: BadgeDollarSign,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Mã Tra Cứu',
      href: '/admin/tracking',
      icon: ScanSearch,
      badge: null,
      roles: ['admin', 'employee'],
    },
    {
      name: 'Theo Dõi Tài Xế',
      href: '/admin/driver-tracking',
      icon: Route,
      badge: null,
      roles: ['admin'],
    },
    {
      name: 'Chấm Công',
      href: '/admin/attendance',
      icon: CalendarCheck2,
      badge: null,
      roles: ['admin'],
    },
    {
      name: 'Quản lý Tài khoản',
      href: '/admin/users',
      icon: UsersRound,
      badge: null,
      roles: ['admin'], // Chỉ admin được quản lý nhân viên
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings2,
      badge: null,
      roles: ['admin'], // Chỉ admin được đổi cài đặt hệ thống
    },
  ];

  const filteredNavigation = navigation.filter(
    item => !item.roles || (user && item.roles.includes(user.role))
  );

  // Authorization check for the current pathname
  const isAuthorizedPath = () => {
    if (!user) return true; // Handled by middleware or loading state
    if (pathname === '/admin/login' || pathname === '/admin') return true;

    // Find matching nav item (most specific match first)
    const matchingNav = [...navigation]
      .sort((a, b) => b.href.length - a.href.length)
      .find(item => pathname.startsWith(item.href) && item.href !== '/admin');

    if (matchingNav) {
      return !matchingNav.roles || matchingNav.roles.includes(user.role);
    }

    // If route is not in navigation but starts with /admin, we assume it's protected by admin role by default for safety
    if (pathname.startsWith('/admin')) {
      return user.role === 'admin';
    }
    return true;
  };

  const isAuth = isAuthorizedPath();

  // Close the mobile drawer whenever the route changes
  useEffect(() => setSidebarOpen(false), [pathname]);

  const activeNav = [...navigation]
    .sort((a, b) => b.href.length - a.href.length)
    .find(item => (item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href)));
  const pageTitle = activeNav?.name || 'Dashboard';
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Admin';
  const commands = [
    ...filteredNavigation.map(item => ({
      id: item.href,
      label: item.name,
      group: 'Đi tới trang',
      icon: item.icon,
      run: () => router.push(item.href),
    })),
    {
      id: 'new-post',
      label: 'Viết bài mới',
      group: 'Thao tác',
      icon: SquarePen,
      keywords: 'blog tao bai viet',
      run: () => router.push('/admin/blogs/create'),
    },
    {
      id: 'new-tracking',
      label: 'Tạo mã tra cứu B2B',
      group: 'Thao tác',
      icon: ScanSearch,
      keywords: 'tracking ma tieu huy',
      run: () => router.push('/admin/tracking'),
    },
    {
      id: 'view-site',
      label: 'Mở website',
      group: 'Thao tác',
      icon: ExternalLink,
      run: () => window.open('/', '_blank', 'noopener'),
    },
    {
      id: 'logout',
      label: 'Đăng xuất',
      group: 'Tài khoản',
      icon: LogOut,
      keywords: 'logout sign out',
      run: handleLogout,
    },
  ];

  if (loading) {
    return (
      <div className="admin-root flex min-h-screen items-center justify-center">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-primary/20 border-t-primary shadow-[var(--glow)]" />
      </div>
    );
  }

  // Bỏ qua layout admin (sidebar, topbar) nếu đang ở trang login
  if (pathname === '/admin/login') {
    return <div className="admin-root">{children}</div>;
  }

  return (
    <div className="admin-root min-h-screen font-jakarta text-foreground">
      <div className="grid-overlay pointer-events-none fixed inset-0 opacity-40" />

      {/* Sidebar */}
      <aside
        className={cx(
          'fixed inset-y-0 left-0 z-40 p-3 transition-transform duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Điều hướng quản trị"
      >
        <div className="glass flex h-full w-64 flex-col !bg-[hsl(var(--background)/0.75)]">
          {/* Brand */}
          <div className="border-b border-white/10 p-5">
            <Link href="/admin" className="group flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[var(--glow)] transition-transform group-hover:scale-105">
                <Shield className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span>
                <span className="block font-bold tracking-tight text-foreground">Admin Panel</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  Bảo Long Scrap
                </span>
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto p-3">
            {filteredNavigation.map(item => {
              const isActive = activeNav?.href === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cx(
                    'group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-primary/15 text-primary'
                      : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                  )}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary shadow-[var(--glow)]" />
                  )}
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  <span className="flex-1 truncate">{item.name}</span>
                  {item.badge && (
                    <span className="rounded-full bg-primary px-2 py-0.5 font-mono text-[10px] font-bold text-primary-foreground">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User */}
          <div className="border-t border-white/10 p-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                aria-expanded={profileMenuOpen}
                className="group flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 transition-colors hover:border-primary/40"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-primary/15 font-bold text-primary">
                  {user?.email?.charAt(0)?.toUpperCase() || 'A'}
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block truncate text-sm font-semibold text-foreground">{displayName}</span>
                  <span className="block truncate text-[11px] text-muted-foreground">
                    {user?.email || 'admin@baolongscrap.vn'}
                  </span>
                </span>
                <ChevronDown
                  className={cx(
                    'h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform',
                    profileMenuOpen && 'rotate-180'
                  )}
                />
              </button>

              {profileMenuOpen && (
                <div className="absolute bottom-full left-0 right-0 z-50 mb-2 overflow-hidden rounded-2xl border border-white/10 bg-[hsl(var(--background)/0.95)] shadow-2xl backdrop-blur-xl">
                  <div className="border-b border-white/10 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-foreground">{displayName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {user?.email || 'admin@baolongscrap.vn'}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                      {user?.role || 'online'}
                    </span>
                  </div>
                  <div className="py-1">
                    {[
                      { label: 'Cài đặt tài khoản', href: '/admin/settings', Icon: Settings },
                      { label: 'Thông tin cá nhân', href: '/admin/settings?tab=profile', Icon: User },
                    ].map(({ label, href, Icon }) => (
                      <button
                        key={href}
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          router.push(href);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/5 hover:text-primary"
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setProfileMenuOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
                    >
                      <LogOut className="h-4 w-4" strokeWidth={1.75} />
                      Đăng xuất
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="relative lg:pl-[17.5rem]">
        <header className="sticky top-0 z-30 px-3 pt-3">
          <div className="glass flex items-center justify-between gap-4 !rounded-2xl !bg-[hsl(var(--background)/0.7)] px-4 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label={sidebarOpen ? 'Đóng menu' : 'Mở menu'}
                aria-expanded={sidebarOpen}
                className="rounded-xl border border-white/10 p-2 text-muted-foreground transition-colors hover:text-foreground lg:hidden"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
              <div>
                <p className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-primary sm:block">
                  Quản trị
                </p>
                <h1 className="font-jakarta text-lg font-bold tracking-tight text-foreground sm:text-xl">
                  {pageTitle}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden items-center gap-2 rounded-xl border border-white/10 py-2 pl-3 pr-2 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground md:flex"
                aria-label="Tìm nhanh (Ctrl K)"
              >
                <Search className="h-4 w-4" />
                <span className="pr-6">Tìm nhanh…</span>
                <kbd className="rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[10px]">Ctrl K</kbd>
              </button>
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="rounded-xl border border-white/10 p-2.5 text-muted-foreground transition-colors hover:text-primary md:hidden"
                aria-label="Tìm nhanh"
              >
                <Search className="h-5 w-5" />
              </button>
              <NotificationsPanel
                supabase={supabase}
                onCounts={({ contacts, comments }) => {
                  setUnreadCount(contacts);
                  setPendingCommentsCount(comments);
                }}
              />
              <Link href="/" target="_blank" className="btn btn-outline hidden !px-4 !py-2 sm:inline-flex">
                Xem website
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </header>

        <main className="relative z-10 p-3 pt-6 sm:p-6">
          {!isAuth ? (
            <div className="glass mx-auto flex min-h-[50vh] max-w-lg flex-col items-center justify-center p-10 text-center">
              <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl border border-destructive/40 bg-destructive/10 text-destructive">
                <Shield className="h-8 w-8" strokeWidth={1.75} />
              </span>
              <h2 className="mb-2 text-2xl font-bold text-foreground">Truy cập bị từ chối</h2>
              <p className="text-muted-foreground">Bạn không có quyền truy cập vào khu vực này.</p>
              <Link href="/admin" className="btn btn-primary mt-6">
                Về Bảng Điều Khiển
              </Link>
            </div>
          ) : (
            children
          )}
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} commands={commands} />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'hsl(var(--card))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
        }}
      />
    </div>
  );
}
