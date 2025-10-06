-- =====================================================
-- Blog Analytics System - Supabase Migration
-- =====================================================
-- Created: 2025-10-07
-- Description: Tables for tracking blog views, likes, and comments
-- =====================================================

-- =====================================================
-- 1. BLOG ANALYTICS TABLE (Summary table for each blog)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.blog_analytics (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    total_views INTEGER DEFAULT 0,
    unique_views INTEGER DEFAULT 0,
    total_likes INTEGER DEFAULT 0,
    total_comments INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster lookup by slug
CREATE INDEX IF NOT EXISTS idx_blog_analytics_slug ON public.blog_analytics(slug);
CREATE INDEX IF NOT EXISTS idx_blog_analytics_views ON public.blog_analytics(total_views DESC);
CREATE INDEX IF NOT EXISTS idx_blog_analytics_likes ON public.blog_analytics(total_likes DESC);

-- =====================================================
-- 2. BLOG VIEWS LOG TABLE (Detailed view tracking)
-- =====================================================
CREATE TABLE IF NOT EXISTS public.blog_views_log (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    blog_slug TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    session_id TEXT, -- For anonymous users
    ip_address TEXT,
    user_agent TEXT,
    referrer TEXT,
    viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for analytics queries
CREATE INDEX IF NOT EXISTS idx_blog_views_log_slug ON public.blog_views_log(blog_slug);
CREATE INDEX IF NOT EXISTS idx_blog_views_log_user ON public.blog_views_log(user_id);
CREATE INDEX IF NOT EXISTS idx_blog_views_log_session ON public.blog_views_log(session_id);
CREATE INDEX IF NOT EXISTS idx_blog_views_log_date ON public.blog_views_log(viewed_at DESC);

-- =====================================================
-- 3. BLOG LIKES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.blog_likes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    blog_slug TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    session_id TEXT, -- For anonymous users
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(blog_slug, user_id), -- Prevent duplicate likes from same user
    UNIQUE(blog_slug, session_id) -- Prevent duplicate likes from same session
);

-- Indexes for faster lookup
CREATE INDEX IF NOT EXISTS idx_blog_likes_slug ON public.blog_likes(blog_slug);
CREATE INDEX IF NOT EXISTS idx_blog_likes_user ON public.blog_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_blog_likes_session ON public.blog_likes(session_id);

-- =====================================================
-- 4. BLOG COMMENTS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.blog_comments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    blog_slug TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    author_name TEXT NOT NULL,
    author_email TEXT NOT NULL,
    author_avatar TEXT,
    content TEXT NOT NULL,
    parent_id UUID REFERENCES public.blog_comments(id) ON DELETE CASCADE, -- For nested replies
    is_approved BOOLEAN DEFAULT false, -- Admin moderation
    likes_count INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for efficient queries
CREATE INDEX IF NOT EXISTS idx_blog_comments_slug ON public.blog_comments(blog_slug);
CREATE INDEX IF NOT EXISTS idx_blog_comments_user ON public.blog_comments(user_id);
CREATE INDEX IF NOT EXISTS idx_blog_comments_parent ON public.blog_comments(parent_id);
CREATE INDEX IF NOT EXISTS idx_blog_comments_approved ON public.blog_comments(is_approved);
CREATE INDEX IF NOT EXISTS idx_blog_comments_date ON public.blog_comments(created_at DESC);

-- =====================================================
-- 5. COMMENT LIKES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS public.comment_likes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    comment_id UUID NOT NULL REFERENCES public.blog_comments(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    session_id TEXT, -- For anonymous users
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(comment_id, user_id),
    UNIQUE(comment_id, session_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_comment_likes_comment ON public.comment_likes(comment_id);
CREATE INDEX IF NOT EXISTS idx_comment_likes_user ON public.comment_likes(user_id);

-- =====================================================
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE public.blog_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_views_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comment_likes ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- Blog Analytics Policies
-- =====================================================
-- Everyone can read analytics
CREATE POLICY "Anyone can read blog analytics"
    ON public.blog_analytics FOR SELECT
    USING (true);

-- Only service role can insert/update analytics (via API)
CREATE POLICY "Service role can manage blog analytics"
    ON public.blog_analytics FOR ALL
    USING (auth.role() = 'service_role');

-- =====================================================
-- Blog Views Log Policies
-- =====================================================
-- Anyone can insert view logs (tracked automatically)
CREATE POLICY "Anyone can insert view logs"
    ON public.blog_views_log FOR INSERT
    WITH CHECK (true);

-- Users can read their own view logs
CREATE POLICY "Users can read own view logs"
    ON public.blog_views_log FOR SELECT
    USING (auth.uid() = user_id OR user_id IS NULL);

-- Service role can read all view logs (for analytics)
CREATE POLICY "Service role can read all view logs"
    ON public.blog_views_log FOR SELECT
    USING (auth.role() = 'service_role');

-- =====================================================
-- Blog Likes Policies
-- =====================================================
-- Anyone can read likes count
CREATE POLICY "Anyone can read blog likes"
    ON public.blog_likes FOR SELECT
    USING (true);

-- Anyone can insert likes (authenticated or anonymous)
CREATE POLICY "Anyone can insert blog likes"
    ON public.blog_likes FOR INSERT
    WITH CHECK (true);

-- Users can delete their own likes
CREATE POLICY "Users can delete own likes"
    ON public.blog_likes FOR DELETE
    USING (auth.uid() = user_id OR user_id IS NULL);

-- =====================================================
-- Blog Comments Policies
-- =====================================================
-- Everyone can read approved comments
CREATE POLICY "Anyone can read approved comments"
    ON public.blog_comments FOR SELECT
    USING (is_approved = true OR auth.uid() = user_id);

-- Anyone can insert comments (will be moderated)
CREATE POLICY "Anyone can insert comments"
    ON public.blog_comments FOR INSERT
    WITH CHECK (true);

-- Users can update their own comments
CREATE POLICY "Users can update own comments"
    ON public.blog_comments FOR UPDATE
    USING (auth.uid() = user_id);

-- Users can delete their own comments
CREATE POLICY "Users can delete own comments"
    ON public.blog_comments FOR DELETE
    USING (auth.uid() = user_id);

-- Service role can manage all comments (admin moderation)
CREATE POLICY "Service role can manage all comments"
    ON public.blog_comments FOR ALL
    USING (auth.role() = 'service_role');

-- =====================================================
-- Comment Likes Policies
-- =====================================================
-- Anyone can read comment likes
CREATE POLICY "Anyone can read comment likes"
    ON public.comment_likes FOR SELECT
    USING (true);

-- Anyone can insert comment likes
CREATE POLICY "Anyone can insert comment likes"
    ON public.comment_likes FOR INSERT
    WITH CHECK (true);

-- Users can delete their own comment likes
CREATE POLICY "Users can delete own comment likes"
    ON public.comment_likes FOR DELETE
    USING (auth.uid() = user_id OR user_id IS NULL);

-- =====================================================
-- 7. FUNCTIONS & TRIGGERS
-- =====================================================

-- Function to update blog_analytics when views change
CREATE OR REPLACE FUNCTION update_blog_views()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.blog_analytics (slug, title, total_views, unique_views)
    VALUES (
        NEW.blog_slug,
        NEW.blog_slug, -- Will be updated by API with actual title
        1,
        1
    )
    ON CONFLICT (slug)
    DO UPDATE SET
        total_views = blog_analytics.total_views + 1,
        updated_at = NOW();
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on blog_views_log insert
CREATE TRIGGER trigger_update_blog_views
    AFTER INSERT ON public.blog_views_log
    FOR EACH ROW
    EXECUTE FUNCTION update_blog_views();

-- Function to update blog_analytics when likes change
CREATE OR REPLACE FUNCTION update_blog_likes_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.blog_analytics
        SET total_likes = total_likes + 1,
            updated_at = NOW()
        WHERE slug = NEW.blog_slug;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.blog_analytics
        SET total_likes = GREATEST(total_likes - 1, 0),
            updated_at = NOW()
        WHERE slug = OLD.blog_slug;
    END IF;
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on blog_likes insert/delete
CREATE TRIGGER trigger_update_blog_likes_count
    AFTER INSERT OR DELETE ON public.blog_likes
    FOR EACH ROW
    EXECUTE FUNCTION update_blog_likes_count();

-- Function to update blog_analytics when comments change
CREATE OR REPLACE FUNCTION update_blog_comments_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.blog_analytics
        SET total_comments = total_comments + 1,
            updated_at = NOW()
        WHERE slug = NEW.blog_slug;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.blog_analytics
        SET total_comments = GREATEST(total_comments - 1, 0),
            updated_at = NOW()
        WHERE slug = OLD.blog_slug;
    END IF;
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on blog_comments insert/delete
CREATE TRIGGER trigger_update_blog_comments_count
    AFTER INSERT OR DELETE ON public.blog_comments
    FOR EACH ROW
    EXECUTE FUNCTION update_blog_comments_count();

-- Function to update comment likes count
CREATE OR REPLACE FUNCTION update_comment_likes_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE public.blog_comments
        SET likes_count = likes_count + 1,
            updated_at = NOW()
        WHERE id = NEW.comment_id;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE public.blog_comments
        SET likes_count = GREATEST(likes_count - 1, 0),
            updated_at = NOW()
        WHERE id = OLD.comment_id;
    END IF;
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on comment_likes insert/delete
CREATE TRIGGER trigger_update_comment_likes_count
    AFTER INSERT OR DELETE ON public.comment_likes
    FOR EACH ROW
    EXECUTE FUNCTION update_comment_likes_count();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_blog_analytics_updated_at
    BEFORE UPDATE ON public.blog_analytics
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_blog_comments_updated_at
    BEFORE UPDATE ON public.blog_comments
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- 8. SAMPLE DATA (Optional - for testing)
-- =====================================================
-- Uncomment below to insert sample data
/*
INSERT INTO public.blog_analytics (slug, title) VALUES
    ('sample-blog-post-1', 'Sample Blog Post 1'),
    ('sample-blog-post-2', 'Sample Blog Post 2');
*/

-- =====================================================
-- Migration Complete
-- =====================================================
-- To run this migration:
-- 1. Go to Supabase Dashboard > SQL Editor
-- 2. Copy and paste this entire file
-- 3. Click "Run"
-- 
-- Or use Supabase CLI:
-- supabase db push
-- =====================================================
