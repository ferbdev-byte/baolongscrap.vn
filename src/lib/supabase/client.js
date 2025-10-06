import { createBrowserClient } from '@supabase/ssr';

/**
 * Create Supabase client for browser (Client Components)
 * Use this in 'use client' components
 */
export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
