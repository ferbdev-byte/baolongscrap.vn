import { createClient } from '@supabase/supabase-js';

// Client-side Supabase (dùng anon key - public, safe cho browser)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Server-side Supabase (dùng service role key - có quyền admin, chỉ dùng trên server)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
