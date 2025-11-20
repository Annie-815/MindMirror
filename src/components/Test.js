import { supabase } from "./supabaseClient";

async function testConnection() {
  const { data, error } = await supabase.auth.getSession();
  console.log("Session:", data);
  if (error) console.error("Supabase error:", error);
}

testConnection();
