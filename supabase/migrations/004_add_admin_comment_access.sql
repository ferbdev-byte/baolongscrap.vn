-- Migration: Add admin access to blog comments
-- This allows admin users to view all comments (including pending ones)

-- First, drop the old restrictive policy
DROP POLICY IF EXISTS "Anyone can read approved comments" ON public.blog_comments;

-- Create new policy: Everyone can read approved comments OR their own comments
CREATE POLICY "Public can read approved comments"
    ON public.blog_comments FOR SELECT
    USING (
        is_approved = true 
        OR auth.uid() = user_id
    );

-- Create policy: Authenticated users can read ALL comments (for admin dashboard)
CREATE POLICY "Authenticated users can read all comments"
    ON public.blog_comments FOR SELECT
    USING (auth.uid() IS NOT NULL);

-- Note: The "Service role can manage all comments" policy still exists from migration 002
-- This gives authenticated users read access to pending comments for admin dashboard
-- For production, consider checking user role from auth.jwt()->>'role' = 'admin'
