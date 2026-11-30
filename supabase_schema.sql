-- ============================================================================
-- TKIET SGPA Calculator - Supabase Database Schema
-- Run this in your Supabase Project: SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. Create table for storing student SGPA calculation history
CREATE TABLE IF NOT EXISTS public.student_results (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    student_name TEXT NOT NULL,
    prn TEXT NOT NULL,
    department TEXT NOT NULL,
    semester TEXT NOT NULL,
    academic_year TEXT,
    total_credits NUMERIC NOT NULL,
    credit_points NUMERIC NOT NULL,
    sgpa NUMERIC NOT NULL,
    classification TEXT,
    subjects_breakdown JSONB
);

-- 2. Create index on PRN for fast student record search
CREATE INDEX IF NOT EXISTS idx_student_results_prn ON public.student_results(prn);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.student_results ENABLE ROW LEVEL SECURITY;

-- 4. Set RLS Policies allowing public web client to insert and view results
DROP POLICY IF EXISTS "Allow anonymous insert of student results" ON public.student_results;
CREATE POLICY "Allow anonymous insert of student results"
    ON public.student_results
    FOR INSERT
    WITH CHECK (true);

DROP POLICY IF EXISTS "Allow anonymous read of student results" ON public.student_results;
CREATE POLICY "Allow anonymous read of student results"
    ON public.student_results
    FOR SELECT
    USING (true);
