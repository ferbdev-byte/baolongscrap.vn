-- =====================================================
-- Blog Full-Text Search - Supabase Migration
-- =====================================================
-- Created: 2025-10-07
-- Description: Enable full-text search for blog content
-- =====================================================

-- =====================================================
-- 1. CREATE TEXT SEARCH CONFIGURATION FOR VIETNAMESE
-- =====================================================
-- Note: Supabase uses English by default, but we'll create a simple Vietnamese-friendly config

-- Add text search columns to blog_analytics
ALTER TABLE public.blog_analytics 
ADD COLUMN IF NOT EXISTS search_vector tsvector;

-- =====================================================
-- 2. CREATE FUNCTION TO UPDATE SEARCH VECTOR
-- =====================================================
CREATE OR REPLACE FUNCTION update_blog_search_vector()
RETURNS TRIGGER AS $$
BEGIN
    NEW.search_vector := 
        setweight(to_tsvector('simple', COALESCE(NEW.title, '')), 'A') ||
        setweight(to_tsvector('simple', COALESCE(NEW.slug, '')), 'B');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 3. CREATE TRIGGER FOR AUTO-UPDATE
-- =====================================================
DROP TRIGGER IF EXISTS trigger_blog_search_vector ON public.blog_analytics;

CREATE TRIGGER trigger_blog_search_vector
    BEFORE INSERT OR UPDATE ON public.blog_analytics
    FOR EACH ROW
    EXECUTE FUNCTION update_blog_search_vector();

-- =====================================================
-- 4. CREATE GIN INDEX FOR FAST SEARCH
-- =====================================================
CREATE INDEX IF NOT EXISTS idx_blog_search_vector 
ON public.blog_analytics 
USING GIN (search_vector);

-- =====================================================
-- 5. CREATE SEARCH FUNCTION
-- =====================================================
CREATE OR REPLACE FUNCTION search_blogs(search_query TEXT)
RETURNS TABLE (
    id UUID,
    slug TEXT,
    title TEXT,
    total_views INTEGER,
    total_likes INTEGER,
    total_comments INTEGER,
    rank REAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        b.id,
        b.slug,
        b.title,
        b.total_views,
        b.total_likes,
        b.total_comments,
        ts_rank(b.search_vector, to_tsquery('simple', search_query)) as rank
    FROM public.blog_analytics b
    WHERE b.search_vector @@ to_tsquery('simple', search_query)
    ORDER BY rank DESC, b.total_views DESC;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 6. UPDATE EXISTING RECORDS
-- =====================================================
-- Update search vectors for existing blogs
UPDATE public.blog_analytics
SET search_vector = 
    setweight(to_tsvector('simple', COALESCE(title, '')), 'A') ||
    setweight(to_tsvector('simple', COALESCE(slug, '')), 'B');

-- =====================================================
-- 7. GRANT PERMISSIONS
-- =====================================================
-- Grant execute permission on search function
GRANT EXECUTE ON FUNCTION search_blogs(TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION search_blogs(TEXT) TO anon;

-- =====================================================
-- Migration Complete
-- =====================================================
-- Usage example:
-- SELECT * FROM search_blogs('tieu huy');
-- =====================================================
