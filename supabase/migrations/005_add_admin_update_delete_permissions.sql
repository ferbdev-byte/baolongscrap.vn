-- Migration: Add UPDATE and DELETE permissions for authenticated users
-- This allows admin to approve/reject/delete comments

-- Drop ALL existing update/delete policies
DROP POLICY IF EXISTS "Users can update own comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Users can delete own comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Authenticated users can update comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Authenticated users can delete comments" ON public.blog_comments;

-- Create new policy: Authenticated users can UPDATE any comment
CREATE POLICY "Authenticated users can update comments"
    ON public.blog_comments FOR UPDATE
    USING (auth.uid() IS NOT NULL)
    WITH CHECK (auth.uid() IS NOT NULL);

-- Create new policy: Authenticated users can DELETE any comment
CREATE POLICY "Authenticated users can delete comments"
    ON public.blog_comments FOR DELETE
    USING (auth.uid() IS NOT NULL);

-- Note: For production, add role check:
-- USING (auth.uid() IS NOT NULL AND auth.jwt()->>'role' = 'admin')
