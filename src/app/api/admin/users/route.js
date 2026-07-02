import { NextResponse } from 'next/server';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { withRoleAuth } from '@/src/lib/auth/admin';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

const supabaseAdmin =
  supabaseUrl && supabaseServiceKey
    ? createSupabaseClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })
    : null;

// GET all users and their roles
export const GET = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) {
        throw new Error('Supabase Admin client not initialized');
      }

      // 1. Fetch all users from auth.users (via listUsers)
      const {
        data: { users },
        error: usersError,
      } = await supabaseAdmin.auth.admin.listUsers();

      if (usersError) throw usersError;

      // 2. Fetch all roles from user_roles
      const { data: rolesData, error: rolesError } = await supabaseAdmin
        .from('user_roles')
        .select('*');

      if (rolesError) throw rolesError;

      // Map roles to users
      const mappedUsers = users.map(user => {
        const roleRecord = rolesData.find(r => r.user_id === user.id);
        return {
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || '',
          created_at: user.created_at,
          last_sign_in_at: user.last_sign_in_at,
          role: roleRecord ? roleRecord.role : 'employee', // default is employee if no record
        };
      });

      return NextResponse.json({ success: true, users: mappedUsers });
    } catch (error) {
      console.error('Error fetching users:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to fetch users' },
        { status: 500 }
      );
    }
  },
  ['admin']
);

// POST create a new user (admin or employee)
export const POST = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) {
        throw new Error('Supabase Admin client not initialized');
      }

      const body = await request.json();
      const { email, password, full_name, role } = body;

      if (!email || !password || !role) {
        return NextResponse.json(
          { success: false, error: 'Email, password, and role are required' },
          { status: 400 }
        );
      }

      if (role !== 'admin' && role !== 'employee' && role !== 'driver') {
        return NextResponse.json(
          { success: false, error: 'Role must be admin, employee, or driver' },
          { status: 400 }
        );
      }

      // 1. Create user in auth.users
      const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true, // auto-confirm so they can log in
        user_metadata: { full_name },
      });

      if (authError) {
        // Return a 400 with the error message (e.g., email already exists)
        return NextResponse.json({ success: false, error: authError.message }, { status: 400 });
      }

      const newUserId = authData.user.id;

      // 2. Assign role in user_roles
      const { error: roleError } = await supabaseAdmin
        .from('user_roles')
        .insert([{ user_id: newUserId, role }]);

      if (roleError) {
        // Even if role assignment fails, user is created, but we should log it
        console.error('Error assigning role to user:', roleError);
      }

      return NextResponse.json({
        success: true,
        message: 'User created successfully',
        user: { id: newUserId, email, full_name, role },
      });
    } catch (error) {
      console.error('Error creating user:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to create user' },
        { status: 500 }
      );
    }
  },
  ['admin']
);

// DELETE user (admin only)
export const DELETE = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) {
        throw new Error('Supabase Admin client not initialized');
      }

      const body = await request.json();
      const { id } = body;

      if (!id) {
        return NextResponse.json({ success: false, error: 'User ID is required' }, { status: 400 });
      }

      // First delete from user_roles (optional if cascade is on, but safe to do)
      await supabaseAdmin.from('user_roles').delete().eq('user_id', id);

      // Then delete from auth.users
      const { error: deleteError } = await supabaseAdmin.auth.admin.deleteUser(id);

      if (deleteError) {
        throw deleteError;
      }

      return NextResponse.json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
      console.error('Error deleting user:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to delete user' },
        { status: 500 }
      );
    }
  },
  ['admin']
);

// PATCH update user role (admin only)
export const PATCH = withRoleAuth(
  async request => {
    try {
      if (!supabaseAdmin) {
        throw new Error('Supabase Admin client not initialized');
      }

      const body = await request.json();
      const { id, role } = body;

      if (!id || !role) {
        return NextResponse.json(
          { success: false, error: 'User ID and role are required' },
          { status: 400 }
        );
      }

      if (role !== 'admin' && role !== 'employee' && role !== 'driver') {
        return NextResponse.json(
          { success: false, error: 'Role must be admin, employee, or driver' },
          { status: 400 }
        );
      }

      // Update role in user_roles table
      const { error: roleError } = await supabaseAdmin
        .from('user_roles')
        .upsert({ user_id: id, role }, { onConflict: 'user_id' });

      if (roleError) {
        throw roleError;
      }

      return NextResponse.json({ success: true, message: 'User role updated successfully' });
    } catch (error) {
      console.error('Error updating user role:', error);
      return NextResponse.json(
        { success: false, error: error.message || 'Failed to update user role' },
        { status: 500 }
      );
    }
  },
  ['admin']
);
