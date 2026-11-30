/**
 * Supabase Integration for TKIET SGPA Calculator
 * Handles saving student calculation history and fetching past result records.
 */

const SUPABASE_CONFIG = {
  // You can paste your Supabase Project URL and Anon Key below:
  url: window.__SUPABASE_URL__ || localStorage.getItem("TKIET_SUPABASE_URL") || "",
  anonKey: window.__SUPABASE_ANON_KEY__ || localStorage.getItem("TKIET_SUPABASE_ANON_KEY") || ""
};

let supabaseClient = null;

function getSupabaseClient() {
  if (supabaseClient) return supabaseClient;

  const url = SUPABASE_CONFIG.url || localStorage.getItem("TKIET_SUPABASE_URL");
  const key = SUPABASE_CONFIG.anonKey || localStorage.getItem("TKIET_SUPABASE_ANON_KEY");

  if (url && key && typeof supabase !== "undefined") {
    try {
      supabaseClient = supabase.createClient(url, key);
      return supabaseClient;
    } catch (err) {
      console.warn("Error initializing Supabase client:", err);
    }
  }
  return null;
}

function isSupabaseConfigured() {
  const client = getSupabaseClient();
  return client !== null;
}

async function saveStudentResultToSupabase(record) {
  const client = getSupabaseClient();
  if (!client) {
    return { success: false, error: "Supabase not configured" };
  }

  try {
    const { data, error } = await client
      .from("student_results")
      .insert([
        {
          student_name: record.studentName,
          prn: record.prn,
          department: record.department,
          semester: record.semester,
          academic_year: record.academicYear,
          total_credits: record.totalCredits,
          credit_points: record.creditPoints,
          sgpa: record.sgpa,
          classification: record.classification,
          subjects_breakdown: record.subjectsBreakdown,
          created_at: new Date().toISOString()
        }
      ])
      .select();

    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error("Supabase insert error:", err);
    return { success: false, error: err.message || err };
  }
}

async function fetchResultsByPrnFromSupabase(prn) {
  const client = getSupabaseClient();
  if (!client) {
    return { success: false, error: "Supabase not configured" };
  }

  try {
    const { data, error } = await client
      .from("student_results")
      .select("*")
      .eq("prn", prn)
      .order("created_at", { ascending: false });

    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    console.error("Supabase fetch error:", err);
    return { success: false, error: err.message || err };
  }
}

function updateSupabaseCredentials(url, key) {
  if (url && key) {
    localStorage.setItem("TKIET_SUPABASE_URL", url.trim());
    localStorage.setItem("TKIET_SUPABASE_ANON_KEY", key.trim());
    SUPABASE_CONFIG.url = url.trim();
    SUPABASE_CONFIG.anonKey = key.trim();
    supabaseClient = null;
    return getSupabaseClient() !== null;
  }
  return false;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SUPABASE_CONFIG,
    getSupabaseClient,
    isSupabaseConfigured,
    saveStudentResultToSupabase,
    fetchResultsByPrnFromSupabase,
    updateSupabaseCredentials
  };
}
