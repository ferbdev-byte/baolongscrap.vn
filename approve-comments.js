/**
 * Quick script to approve pending comments for testing
 * Run: node approve-comments.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function approveAllPendingComments() {
  console.log('🔍 Finding pending comments...\n');

  // Get all pending comments
  const { data: pendingComments, error: fetchError } = await supabase
    .from('blog_comments')
    .select('*')
    .eq('is_approved', false);

  if (fetchError) {
    console.error('❌ Error fetching comments:', fetchError.message);
    return;
  }

  if (pendingComments.length === 0) {
    console.log('✅ No pending comments to approve');
    return;
  }

  console.log(`📋 Found ${pendingComments.length} pending comment(s):\n`);

  pendingComments.forEach((comment, i) => {
    console.log(`   ${i + 1}. ${comment.author_name} - "${comment.content.substring(0, 50)}..."`);
  });

  console.log('\n⏳ Approving comments...\n');

  // Approve all pending comments
  const { data: approvedComments, error: updateError } = await supabase
    .from('blog_comments')
    .update({ is_approved: true })
    .eq('is_approved', false)
    .select();

  if (updateError) {
    console.error('❌ Error approving comments:', updateError.message);
    return;
  }

  console.log(`✅ Successfully approved ${approvedComments.length} comment(s)!\n`);

  approvedComments.forEach((comment, i) => {
    console.log(`   ${i + 1}. ✅ Approved: ${comment.author_name}'s comment`);
    console.log(`      Blog: ${comment.blog_slug}`);
  });

  console.log('\n🎉 Done! Comments should now be visible on the blog page.');
  console.log('💡 Tip: Refresh your blog page to see the comments.');
}

approveAllPendingComments().catch(console.error);
