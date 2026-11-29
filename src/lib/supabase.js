import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

const validProjectUrl = typeof url === 'string' && /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(url.trim());
const validPublicKey = typeof key === 'string' && (key.trim().startsWith('sb_publishable_') || key.trim().startsWith('eyJ'));

export const supabaseConfigured = validProjectUrl && validPublicKey;
export const supabase = supabaseConfigured ? createClient(url, key) : null;

