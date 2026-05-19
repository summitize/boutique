import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const fallbackSupabaseUrl = 'https://placeholder.supabase.co';
const fallbackSupabaseKey = 'placeholder-key';

export const supabase = createClient(
  supabaseUrl || fallbackSupabaseUrl,
  supabaseKey || fallbackSupabaseKey
);

export const supabaseAdmin = createClient(
  supabaseUrl || fallbackSupabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY || fallbackSupabaseKey
);

// Helper function to get current user
export async function getCurrentUser(accessToken: string) {
  try {
    const { data, error } = await supabase.auth.getUser(accessToken);
    if (error) throw error;
    return data.user;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}

// Helper function to verify admin
export async function verifyAdmin(userId: string) {
  try {
    const { data, error } = await supabaseAdmin
      .from('users')
      .select('role')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data?.role === 'admin';
  } catch (error) {
    console.error('Error verifying admin:', error);
    return false;
  }
}
