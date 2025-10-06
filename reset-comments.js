/**
 * Reset comments to pending status for testing moderation workflow
 * Run: node reset-comments.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function resetCommentsToPending() {
  console.log('🔄 Resetting comments to pending status...\n');

  // Set all comments back to pending
  const { data: resetComments, error: updateError } = await supabase
    .from('blog_comments')
    .update({ is_approved: false })
    .eq('is_approved', true)
    .select();

  if (updateError) {
    console.error('❌ Error resetting comments:', updateError.message);
    return;
  }

  if (!resetComments || resetComments.length === 0) {
    console.log('ℹ️  No approved comments to reset');
    return;
  }

  console.log(`✅ Successfully reset ${resetComments.length} comment(s) to pending!\n`);

  resetComments.forEach((comment, i) => {
    console.log(`   ${i + 1}. ⏳ Set to PENDING: ${comment.author_name}'s comment`);
    console.log(`      Blog: ${comment.blog_slug}`);
    console.log(`      Content: "${comment.content.substring(0, 50)}..."`);
  });

  console.log('\n🎯 Next steps:');
  console.log('   1. Go to /admin/blogs/comments');
  console.log('   2. You should see pending badge with count');
  console.log('   3. Click "Duyệt" (Approve) button to approve comments');
  console.log('   4. Refresh blog page to see approved comments');
  console.log('\n💡 This is the FULL moderation workflow!');
}

resetCommentsToPending().catch(console.error);
