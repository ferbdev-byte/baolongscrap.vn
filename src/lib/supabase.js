import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder';

// Client-side Supabase (dùng anon key - public, safe cho browser)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Server-side Supabase (dùng service role key - có quyền admin, chỉ dùng trên server)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);
