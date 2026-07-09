/**
 * Script để tạo Admin User trong Supabase
 *
 * Cách chạy:
 * node scripts/create-admin.js
 */

const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

// Supabase config
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials!');
  console.error(
    'Make sure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in .env.local'
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Admin credentials
const ADMIN_EMAIL = 'admin@baolongscrap.vn';
const ADMIN_PASSWORD = process.env.ADMIN_INITIAL_PASSWORD || 'BaoLong@2025!Admin'; // ⚠️ Please set ADMIN_INITIAL_PASSWORD in .env.local

async function createAdminUser() {
  console.log('🔐 Creating admin user...\n');

  try {
    // Check if admin already exists
    const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();

    if (listError) {
      console.error('❌ Error checking existing users:', listError.message);
      return;
    }

    const existingAdmin = existingUsers.users.find(user => user.email === ADMIN_EMAIL);

    if (existingAdmin) {
      console.log('⚠️  Admin user already exists!');
      console.log('📧 Email:', existingAdmin.email);
      console.log('🔑 User ID:', existingAdmin.id);
      console.log(
        '\nIf you want to reset password, use Supabase Dashboard or password reset flow.'
      );
      return;
    }

    // Create admin user
    const { data, error } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true, // Auto confirm email
      user_metadata: {
        role: 'admin',
        name: 'Admin',
        created_by: 'setup-script',
      },
    });

    if (error) {
      console.error('❌ Error creating admin:', error.message);
      return;
    }

    console.log('✅ Admin user created successfully!\n');
    console.log('📧 Email:', data.user.email);
    console.log('🔑 User ID:', data.user.id);
    console.log('🔐 Password:', ADMIN_PASSWORD);
    console.log('\n🎉 You can now login at:');
    console.log('   - Local: http://localhost:3000/admin/login');
    console.log('   - Production: https://baolongscrap.vn/admin/login');
    console.log('\n⚠️  IMPORTANT: Change the password after first login!');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  }
}

// Run the script
createAdminUser();
