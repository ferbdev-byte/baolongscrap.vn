import { SITE_URL, SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";
import type { ContactForm } from "./validate";

export type Blog = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  content?: string;
  image: string | null;
  author: string | null;
  published_at: string | null;
  created_at: string;
};

// Blog images are stored as site-relative paths (e.g. /blogs/x.jpg)
export const absUrl = (src?: string | null) =>
  !src ? `${SITE_URL}/social-banner.png` : /^https?:\/\//.test(src) ? src : `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`;

// Read-only PostgREST call with the anon key; RLS must allow anon SELECT on published blogs.
async function rest<T>(query: string): Promise<T> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${query}`, {
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}`);
  return res.json();
}

const LIST = "id,slug,title,description,image,author,published_at,created_at";

export const getBlogs = () =>
  rest<Blog[]>(`blogs?select=${LIST}&is_published=eq.true&order=published_at.desc.nullslast,created_at.desc`);

export const getBlog = async (slug: string) =>
  (await rest<Blog[]>(`blogs?select=${LIST},content&is_published=eq.true&slug=eq.${encodeURIComponent(slug)}&limit=1`))[0];

export async function sendContact(form: ContactForm): Promise<string> {
  const res = await fetch(`${SITE_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Gửi thất bại, vui lòng gọi hotline 087.678.9252");
  return data.message;
}
