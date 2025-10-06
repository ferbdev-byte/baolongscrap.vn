# Quick Fix: Policy Already Exists Error

## Problem

```
ERROR: 42710: policy "Authenticated users can update comments" already exists
```

## Root Cause

Policies đã được tạo trong các migrations trước:

- Migration 002: "Users can update own comments"
- Migration 004: Có thể đã chạy thủ công tạo policy này

## Solution

### **Migration 005 (Updated):**

```sql
-- Drop ALL existing policies first
DROP POLICY IF EXISTS "Users can update own comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Users can delete own comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Authenticated users can update comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Authenticated users can delete comments" ON public.blog_comments;

-- Then create new ones
CREATE POLICY "Authenticated users can update comments" ...
CREATE POLICY "Authenticated users can delete comments" ...
```

## Alternative: Manual Fix in Supabase

Nếu migration vẫn không chạy được, run từng lệnh riêng:

### **Step 1: Drop all policies**

```sql
DROP POLICY IF EXISTS "Users can update own comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Users can delete own comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Authenticated users can update comments" ON public.blog_comments;
DROP POLICY IF EXISTS "Authenticated users can delete comments" ON public.blog_comments;
```

### **Step 2: Create new policies**

```sql
CREATE POLICY "Authenticated users can update comments"
    ON public.blog_comments FOR UPDATE
    USING (auth.uid() IS NOT NULL)
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete comments"
    ON public.blog_comments FOR DELETE
    USING (auth.uid() IS NOT NULL);
```

## Verify

Check existing policies:

```sql
SELECT schemaname, tablename, policyname
FROM pg_policies
WHERE tablename = 'blog_comments';
```

Should see:

```
✅ Public can read approved comments
✅ Authenticated users can read all comments
✅ Authenticated users can update comments
✅ Authenticated users can delete comments
✅ Service role can manage all comments
✅ Anyone can insert comments
```

---

**Try running the updated migration 005 now!**
