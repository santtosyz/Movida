import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const key = (
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)?.trim();

const validUrl = !!url && /^https:\/\//i.test(url);
export const supabaseConfigStatus = {
  urlPresent: !!url,
  keyPresent: !!key,
  urlLooksValid: validUrl,
};

export const supabase = validUrl && key
  ? createClient(url!, key, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;
