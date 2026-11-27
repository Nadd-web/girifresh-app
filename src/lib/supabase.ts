import { createClient, SupabaseClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '';
const rawAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '';

const isValidHttpUrl = (value: string): boolean => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

let client: SupabaseClient | null = null;

if (!rawUrl || !rawAnonKey) {
  console.error(
    'Supabase initialization skipped: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is empty. Using localStorage fallback.'
  );
} else if (!isValidHttpUrl(rawUrl)) {
  console.error(
    `Supabase initialization error: Invalid VITE_SUPABASE_URL format ("${rawUrl}"). Expected http:// or https:// URL. Using localStorage fallback.`
  );
} else {
  try {
    client = createClient(rawUrl, rawAnonKey);
  } catch (err) {
    console.error('Supabase createClient error:', err);
    client = null;
  }
}

export const supabase: SupabaseClient | null = client;
export const isSupabaseConfigured = Boolean(client);
