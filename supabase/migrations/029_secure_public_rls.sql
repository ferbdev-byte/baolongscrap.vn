-- =====================================================
-- Supabase Migration: 029_secure_public_rls.sql
-- Description: Drop overly permissive INSERT policies for anon role
-- =====================================================

-- Contacts table
DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contacts;

-- Blog Views
DROP POLICY IF EXISTS "Anyone can insert view logs" ON public.blog_views_log;

-- Blog Likes
DROP POLICY IF EXISTS "Anyone can insert blog likes" ON public.blog_likes;

-- Blog Comments
DROP POLICY IF EXISTS "Anyone can insert comments" ON public.blog_comments;

-- Comment Likes
DROP POLICY IF EXISTS "Anyone can insert comment likes" ON public.comment_likes;

-- Note: The Next.js API uses supabaseAdmin (service_role) for these operations,
-- which inherently bypasses RLS. Therefore, removing anon INSERT privileges
-- secures the database from direct REST API spam while keeping the application functional.
