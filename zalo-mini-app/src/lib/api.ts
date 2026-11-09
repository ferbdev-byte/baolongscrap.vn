import { SITE_URL, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";

export type Blog = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content?: string;
  image: string | null;
  published_at: string | null;
  created_at: string;
};

// Blog images are stored as site-relative paths (e.g. /blogs/x.jpg)
export const absUrl = (src?: string | null) =>
  !src ? `${SITE_URL}/social-banner.png` : /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`;

export const formatDate = (d?: string | null) => (d ? new Date(d).toLocaleDateString("vi-VN") : "");

// Read-only PostgREST call with the anon key; RLS lets anon read published blogs only.
async function rest<T>(query: string): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  return res.json();
}

const LIST = "id,slug,title,description,image,published_at,created_at";

export const getBlogs = () =>
  rest<Blog[]>(`blogs?select=${LIST}&is_published=eq.true&order=published_at.desc.nullslast,created_at.desc&limit=30`);

export const getBlog = async (slug: string) =>
  (await rest<Blog[]>(`blogs?select=${LIST},content&is_published=eq.true&slug=eq.${encodeURIComponent(slug)}&limit=1`))[0];

// Same endpoint as the website's contact form; the Mini App sends a phone instead of an email.
export async function sendContact(body: { name: string; phone: string; service: string; message: string }) {
  const res = await fetch(`${SITE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Gửi thất bại, vui lòng gọi hotline 087.678.9252");
}
