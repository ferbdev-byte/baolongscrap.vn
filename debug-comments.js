/**
 * Debug script to check comment system
 * Run: node debug-comments.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function checkComments() {
  console.log('🔍 Checking comment system...\n');

  // 1. Check if blog_comments table exists
  console.log('1️⃣ Checking blog_comments table...');
  const { data: allComments, error: allError } = await supabase
    .from('blog_comments')
    .select('*')
    .order('created_at', { ascending: false });

  if (allError) {
    console.error('❌ Error:', allError.message);
    return;
  }

  console.log(`✅ Found ${allComments.length} total comments\n`);

  if (allComments.length > 0) {
    console.log('📋 All comments:');
    allComments.forEach((comment, i) => {
      console.log(`\n   ${i + 1}. ID: ${comment.id}`);
      console.log(`      Blog: ${comment.blog_slug}`);
      console.log(`      Author: ${comment.author_name}`);
      console.log(`      Email: ${comment.author_email}`);
      console.log(`      Content: ${comment.content.substring(0, 50)}...`);
      console.log(`      Approved: ${comment.is_approved ? '✅ Yes' : '❌ No (Pending)'}`);
      console.log(`      Created: ${comment.created_at}`);
      if (comment.parent_id) {
        console.log(`      Reply to: ${comment.parent_id}`);
      }
    });
  } else {
    console.log('⚠️  No comments found in database');
  }

  // 2. Check approved vs pending
  const approved = allComments.filter(c => c.is_approved);
  const pending = allComments.filter(c => !c.is_approved);

  console.log(`\n\n2️⃣ Comment status:`);
  console.log(`   ✅ Approved: ${approved.length}`);
  console.log(`   ⏳ Pending: ${pending.length}`);

  // 3. Check blog analytics
  console.log(`\n\n3️⃣ Checking blog_analytics table...`);
  const { data: analytics, error: analyticsError } = await supabase
    .from('blog_analytics')
    .select('*')
    .order('total_comments', { ascending: false })
    .limit(10);

  if (analyticsError) {
    console.error('❌ Error:', analyticsError.message);
  } else {
    console.log(`✅ Found ${analytics.length} blog analytics records\n`);
    console.log('📊 Top blogs by comments:');
    analytics.forEach((blog, i) => {
      console.log(`   ${i + 1}. ${blog.blog_slug}`);
      console.log(
        `      Views: ${blog.total_views}, Likes: ${blog.total_likes}, Comments: ${blog.total_comments}`
      );
    });
  }

  console.log('\n\n✅ Debug complete!');
  console.log('\n💡 Tips:');
  console.log('   - If you see pending comments, approve them in /admin/blogs/comments');
  console.log('   - If no comments found, try submitting one from the blog page');
  console.log('   - Check browser console for any API errors');
}

checkComments().catch(console.error);
