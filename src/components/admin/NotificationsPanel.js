'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import toast from 'react-hot-toast';
import { Bell, BellRing, CheckCheck, Inbox, MessageSquareText } from 'lucide-react';
import { cx } from '@/src/utils';

const UNREAD_CONTACT_STATUSES = ['new', 'unread'];
const COMMENT_EVENTS = ['comment-approved', 'comment-rejected', 'comment-deleted', 'comment-submitted'];

const ago = date => {
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: vi });
  } catch {
    return '';
  }
};

/**
 * Bell + dropdown listing new contact leads and comments awaiting approval.
 * Live via Supabase realtime (INSERT/UPDATE on contacts and blog_comments);
 * reports counts upward so the sidebar badges stay in sync.
 */
export default function NotificationsPanel({ supabase, onCounts }) {
  const [open, setOpen] = useState(false);
  const [contacts, setContacts] = useState({ count: 0, items: [] });
  const [comments, setComments] = useState({ count: 0, items: [] });
  const [ringing, setRinging] = useState(false);
  const rootRef = useRef(null);
  const onCountsRef = useRef(onCounts);
  onCountsRef.current = onCounts;

  const load = useCallback(async () => {
    const [c, m] = await Promise.all([
      supabase
        .from('contacts')
        .select('id, name, service, created_at', { count: 'exact' })
        .in('status', UNREAD_CONTACT_STATUSES)
        .order('created_at', { ascending: false })
        .limit(5),
      supabase
        .from('blog_comments')
        .select('id, author_name, content, blog_slug, created_at', { count: 'exact' })
        .eq('is_approved', false)
        .order('created_at', { ascending: false })
        .limit(5),
    ]);
    const next = {
      contacts: { count: c.count || 0, items: c.data || [] },
      comments: { count: m.count || 0, items: m.data || [] },
    };
    if (!c.error) setContacts(next.contacts);
    if (!m.error) setComments(next.comments);
    onCountsRef.current?.({ contacts: next.contacts.count, comments: next.comments.count });
  }, [supabase]);

  useEffect(() => {
    load();

    const ring = () => {
      setRinging(true);
      setTimeout(() => setRinging(false), 1200);
    };

    const channel = supabase
      .channel('admin:notifications')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'contacts' }, payload => {
        ring();
        toast.success(`Liên hệ mới từ ${payload.new?.name || 'khách hàng'}`);
        load();
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'blog_comments' }, payload => {
        ring();
        toast(`Bình luận mới chờ duyệt từ ${payload.new?.author_name || 'khách'}`);
        load();
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'contacts' }, load)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'blog_comments' }, load)
      .subscribe();

    // Moderation done in other admin pages
    COMMENT_EVENTS.forEach(e => window.addEventListener(e, load));
    return () => {
      supabase.removeChannel(channel);
      COMMENT_EVENTS.forEach(e => window.removeEventListener(e, load));
    };
  }, [supabase, load]);

  useEffect(() => {
    if (!open) return;
    const onClick = e => rootRef.current && !rootRef.current.contains(e.target) && setOpen(false);
    const onKey = e => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const total = contacts.count + comments.count;
  const BellIcon = ringing ? BellRing : Bell;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={total ? `${total} thông báo mới` : 'Thông báo'}
        className={cx(
          'relative rounded-xl border border-white/10 p-2.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary',
          open && 'border-primary/40 text-primary'
        )}
      >
        <BellIcon className={cx('h-5 w-5', ringing && 'animate-[wiggle_0.4s_ease-in-out_3]')} />
        {total > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 font-mono text-[10px] font-bold text-primary-foreground shadow-[var(--glow)]">
            {total > 99 ? '99+' : total}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Thông báo"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            style={{ transformOrigin: 'top right' }}
            className="absolute right-0 top-full z-50 mt-2 w-[min(24rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-white/10 bg-[hsl(var(--background)/0.95)] shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <p className="font-semibold text-foreground">Thông báo</p>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> realtime
              </span>
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {total === 0 ? (
                <div className="flex flex-col items-center gap-3 px-6 py-10 text-center text-sm text-muted-foreground">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                    <CheckCheck className="h-5 w-5" />
                  </span>
                  Không có thông báo mới
                </div>
              ) : (
                [
                  {
                    title: 'Liên hệ mới',
                    count: contacts.count,
                    href: '/admin/contacts',
                    Icon: Inbox,
                    items: contacts.items.map(c => ({
                      id: c.id,
                      primary: c.name,
                      secondary: c.service || 'Liên hệ chung',
                      at: c.created_at,
                    })),
                  },
                  {
                    title: 'Bình luận chờ duyệt',
                    count: comments.count,
                    href: '/admin/blogs/comments',
                    Icon: MessageSquareText,
                    items: comments.items.map(c => ({
                      id: c.id,
                      primary: c.author_name,
                      secondary: c.content,
                      at: c.created_at,
                    })),
                  },
                ]
                  .filter(group => group.count > 0)
                  .map(group => (
                    <section key={group.title} className="border-b border-white/5 last:border-0">
                      <div className="flex items-center justify-between px-4 pb-1 pt-3">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                          {group.title} · {group.count}
                        </p>
                        <Link
                          href={group.href}
                          onClick={() => setOpen(false)}
                          className="text-xs text-muted-foreground hover:text-primary"
                        >
                          Xem tất cả
                        </Link>
                      </div>
                      <ul className="px-2 pb-2">
                        {group.items.map(item => (
                          <li key={item.id}>
                            <Link
                              href={group.href}
                              onClick={() => setOpen(false)}
                              className="flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/5"
                            >
                              <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                                <group.Icon className="h-4 w-4" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-semibold text-foreground">
                                  {item.primary}
                                </span>
                                <span className="block truncate text-xs text-muted-foreground">
                                  {item.secondary}
                                </span>
                              </span>
                              <span className="whitespace-nowrap text-[11px] text-muted-foreground">
                                {ago(item.at)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
