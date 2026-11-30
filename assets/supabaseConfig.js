/**
 * Supabase Encapsulated Module for TKIET SGPA Calculator
 * Secures client connection and shields credentials from global mutation.
 */
(function (global) {
  'use strict';

  // Private scoped configuration
  const _config = Object.seal({
    url: (typeof window !== 'undefined' && window.__SUPABASE_URL__) || 
         (typeof localStorage !== 'undefined' && localStorage.getItem('TKIET_SUPABASE_URL')) || '',
    anonKey: (typeof window !== 'undefined' && window.__SUPABASE_ANON_KEY__) || 
             (typeof localStorage !== 'undefined' && localStorage.getItem('TKIET_SUPABASE_ANON_KEY')) || ''
  });

  let _client = null;

  function _getClient() {
    if (_client) return _client;
    const url = _config.url || (typeof localStorage !== 'undefined' ? localStorage.getItem('TKIET_SUPABASE_URL') : null);
    const key = _config.anonKey || (typeof localStorage !== 'undefined' ? localStorage.getItem('TKIET_SUPABASE_ANON_KEY') : null);

    if (url && key && typeof supabase !== 'undefined' && typeof supabase.createClient === 'function') {
      try {
        _client = supabase.createClient(url.trim(), key.trim(), {
          auth: { persistSession: false }
        });
        return _client;
      } catch (e) {
        console.warn('Supabase initialization failed:', e.message);
      }
    }
    return null;
  }

  function sanitize(str, maxLen = 100) {
    if (str === null || str === undefined) return '';
    return String(str).trim().substring(0, maxLen);
  }

  const SupabaseService = Object.freeze({
    isConfigured: function () {
      return _getClient() !== null;
    },

    saveResult: async function (record) {
      const client = _getClient();
      if (!client) {
        return { success: false, error: 'Supabase client not initialized' };
      }

      // Input validation & sanitation
      if (!record || typeof record !== 'object') {
        return { success: false, error: 'Invalid record payload' };
      }

      const sanitizedRecord = {
        student_name: sanitize(record.studentName, 120),
        prn: sanitize(record.prn, 40),
        department: sanitize(record.department, 150),
        semester: sanitize(record.semester, 100),
        academic_year: sanitize(record.academicYear, 50),
        total_credits: Math.max(0, Number(record.totalCredits) || 0),
        credit_points: Math.max(0, Number(record.creditPoints) || 0),
        sgpa: Math.min(10.0, Math.max(0.0, Number(record.sgpa) || 0)),
        classification: sanitize(record.classification, 60),
        subjects_breakdown: Array.isArray(record.subjectsBreakdown) ? record.subjectsBreakdown : [],
        created_at: new Date().toISOString()
      };

      try {
        const { data, error } = await client
          .from('student_results')
          .insert([sanitizedRecord])
          .select('id, prn, sgpa, created_at');

        if (error) throw error;
        return { success: true, data };
      } catch (err) {
        return { success: false, error: err.message || 'Database insert failed' };
      }
    },

    fetchByPrn: async function (prn) {
      const client = _getClient();
      if (!client) {
        return { success: false, error: 'Supabase client not initialized' };
      }

      const cleanPrn = sanitize(prn, 40);
      if (!cleanPrn) {
        return { success: false, error: 'PRN is required' };
      }

      try {
        const { data, error } = await client
          .from('student_results')
          .select('id, student_name, prn, department, semester, total_credits, credit_points, sgpa, classification, created_at')
          .eq('prn', cleanPrn)
          .order('created_at', { ascending: false })
          .limit(20);

        if (error) throw error;
        return { success: true, data };
      } catch (err) {
        return { success: false, error: err.message || 'Database query failed' };
      }
    },

    setCredentials: function (url, key) {
      if (url && key) {
        const cleanUrl = sanitize(url, 200);
        const cleanKey = sanitize(key, 500);
        _config.url = cleanUrl;
        _config.anonKey = cleanKey;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('TKIET_SUPABASE_URL', cleanUrl);
          localStorage.setItem('TKIET_SUPABASE_ANON_KEY', cleanKey);
        }
        _client = null;
        return _getClient() !== null;
      }
      return false;
    }
  });

  // Expose frozen service API
  global.TKIET_SUPABASE = SupabaseService;

  // Compatibility bridges
  global.isSupabaseConfigured = SupabaseService.isConfigured;
  global.saveStudentResultToSupabase = SupabaseService.saveResult;
  global.fetchResultsByPrnFromSupabase = SupabaseService.fetchByPrn;

})(typeof window !== 'undefined' ? window : this);
