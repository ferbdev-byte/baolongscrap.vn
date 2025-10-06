/**
 * Interactive Admin User Creation Script
 *
 * Cách chạy:
 * node scripts/create-admin-interactive.js
 */

const { createClient } = require('@supabase/supabase-js');
const readline = require('readline');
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

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePassword(password) {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least 1 uppercase letter';
  }
  if (!/[a-z]/.test(password)) {
    return 'Password must contain at least 1 lowercase letter';
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain at least 1 number';
  }
  return null;
}

async function createAdminUser() {
  console.log('\n🔐 Admin User Creation Wizard\n');
  console.log('════════════════════════════════════════\n');

  try {
    // Get email
    let email;
    while (true) {
      email = await question('📧 Enter admin email: ');
      if (validateEmail(email)) {
        break;
      }
      console.log('❌ Invalid email format. Please try again.\n');
    }

    // Get password
    let password;
    while (true) {
      password = await question('🔐 Enter admin password: ');
      const validation = validatePassword(password);
      if (!validation) {
        break;
      }
      console.log(`❌ ${validation}`);
      console.log('Password requirements:');
      console.log('  - At least 8 characters');
      console.log('  - 1 uppercase letter');
      console.log('  - 1 lowercase letter');
      console.log('  - 1 number\n');
    }

    // Get name
    const name = (await question('👤 Enter admin name (optional): ')) || 'Admin';

    console.log('\n════════════════════════════════════════');
    console.log('\n📋 Confirming details:');
    console.log(`   Email: ${email}`);
    console.log(`   Name: ${name}`);
    console.log(`   Password: ${'*'.repeat(password.length)}`);

    const confirm = await question('\n✅ Create this admin user? (yes/no): ');

    if (confirm.toLowerCase() !== 'yes' && confirm.toLowerCase() !== 'y') {
      console.log('\n❌ Cancelled by user.');
      rl.close();
      return;
    }

    console.log('\n🔄 Creating admin user...\n');

    // Check if admin already exists
    const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers();

    if (listError) {
      console.error('❌ Error checking existing users:', listError.message);
      rl.close();
      return;
    }

    const existingAdmin = existingUsers.users.find(user => user.email === email);

    if (existingAdmin) {
      console.log('⚠️  User with this email already exists!');
      console.log('📧 Email:', existingAdmin.email);
      console.log('🔑 User ID:', existingAdmin.id);
      console.log('\nIf you want to reset password, use Supabase Dashboard.');
      rl.close();
      return;
    }

    // Create admin user
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        role: 'admin',
        name,
        created_by: 'interactive-setup-script',
        created_at: new Date().toISOString(),
      },
    });

    if (error) {
      console.error('❌ Error creating admin:', error.message);
      rl.close();
      return;
    }

    console.log('════════════════════════════════════════');
    console.log('\n✅ Admin user created successfully!\n');
    console.log('📧 Email:', data.user.email);
    console.log('🔑 User ID:', data.user.id);
    console.log('👤 Name:', name);
    console.log('\n🎉 Login at:');
    console.log('   - Local: http://localhost:3000/admin/login');
    console.log('   - Production: https://baolongscrap.vn/admin/login');
    console.log('\n════════════════════════════════════════');
    console.log('\n⚠️  Security Reminders:');
    console.log('   1. Keep your password safe');
    console.log('   2. Enable 2FA in Supabase (recommended)');
    console.log('   3. Change password regularly');
    console.log('   4. Never share your credentials\n');
  } catch (err) {
    console.error('❌ Unexpected error:', err);
  } finally {
    rl.close();
  }
}

// Run the script
createAdminUser();
