// Single shared Supabase client for the whole app.
// Credentials come from environment variables set by the Supabase integration —
// never hardcode URLs or keys in source code.
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    "[Zero Hunger] Missing Supabase environment variables. " +
      "Make sure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set."
  );
}

export const sb = createClient(supabaseUrl, supabaseAnonKey);
