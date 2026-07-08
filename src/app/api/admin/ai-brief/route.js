import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';
import { withRoleAuth } from '@/src/lib/auth/admin';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: { persistSession: false },
});

export const GET = withRoleAuth(async () => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ success: false, brief: null });
    }

    // Gather context for AI brief
    const [blogsRes, contactsRes, commentsRes, viewsRes, topPostRes] = await Promise.all([
      supabase.from('blogs').select('id', { count: 'exact', head: true }).eq('is_published', true),
      supabase.from('contacts').select('id', { count: 'exact', head: true }).eq('is_read', false),
      supabase
        .from('blog_comments')
        .select('id', { count: 'exact', head: true })
        .eq('is_approved', false),
      supabase
        .from('blog_views_log')
        .select('id', { count: 'exact', head: true })
        .gte('viewed_at', new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()),
      supabase
        .from('blog_analytics')
        .select('slug, total_views')
        .order('total_views', { ascending: false })
        .limit(1),
    ]);

    const context = {
      totalBlogs: blogsRes.count || 0,
      unreadContacts: contactsRes.count || 0,
      pendingComments: commentsRes.count || 0,
      viewsToday: viewsRes.count || 0,
      topPost: topPostRes.data?.[0]?.slug || 'N/A',
    };

    const hour = new Date().getHours() + 7; // Vietnam timezone offset
    const greeting = hour < 12 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `Bạn là trợ lý AI cho Admin Dashboard của công ty Bảo Long Scrap (thu mua phế liệu). 
Hãy viết một câu tóm tắt ngắn gọn (tối đa 2 câu, không quá 120 ký tự) về tình hình hôm nay dựa trên dữ liệu sau:
- Tổng bài viết: ${context.totalBlogs}
- Tin nhắn chưa đọc: ${context.unreadContacts}
- Bình luận chờ duyệt: ${context.pendingComments}
- Lượt xem hôm nay: ${context.viewsToday}
- Bài viết nổi bật nhất: ${context.topPost}

Giọng văn: Thân thiện, ngắn gọn, có emoji phù hợp. ${greeting}!
CHỈ TRẢ VỀ CÂU TÓM TẮT, KHÔNG CÓ JSON HAY MARKDOWN.`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    return NextResponse.json({
      success: true,
      brief: text,
      greeting,
    });
  } catch (error) {
    console.error('AI Brief error:', error);
    return NextResponse.json({
      success: false,
      brief: null,
      error: error.message,
    });
  }
}, ['admin', 'super_admin']);
