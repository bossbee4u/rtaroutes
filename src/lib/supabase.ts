import { createClient } from '@supabase/supabase-js';
import env from '@/config/env';

// Browser client (for client-side operations)
// Use dummy values at build time, real values at runtime
const supabaseUrl =
  env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helpers
export const signUp = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data, error } = await supabase.auth.getUser();
  return { data, error };
};

export const getSession = async () => {
  const { data, error } = await supabase.auth.getSession();
  return { data, error };
};

// Data fetching helpers
export const fetchData = async <T>(
  table: string,
  options?: {
    select?: string;
    match?: Record<string, unknown>;
    limit?: number;
    offset?: number;
  }
) => {
  let query = supabase.from(table).select(options?.select || '*');

  if (options?.match) {
    Object.entries(options.match).forEach(([key, value]) => {
      query = query.eq(key, value);
    });
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  if (options?.offset) {
    query = query.range(
      options.offset,
      options.offset + (options.limit || 10) - 1
    );
  }

  const { data, error } = await query;
  return { data: data as T[], error };
};

export const insertData = async <T>(table: string, data: T) => {
  const { data: result, error } = await supabase
    .from(table)
    .insert([data])
    .select();
  return { data: result as T[], error };
};

export const updateData = async <T>(
  table: string,
  id: string,
  data: Partial<T>
) => {
  const { data: result, error } = await supabase
    .from(table)
    .update(data)
    .eq('id', id)
    .select();
  return { data: result as T[], error };
};

export const deleteData = async (table: string, id: string) => {
  const { error } = await supabase.from(table).delete().eq('id', id);
  return { error };
};
