# TKIET Universal B.Tech SGPA Calculator (with Supabase Cloud)

Official Academic SGPA (Semester Grade Point Average) calculator for students of **Tatyasaheb Kore Institute of Engineering & Technology (TKIET), Warananagar** (Autonomous, affiliated to Warana University).

Built in accordance with the official **NEP 2020 Autonomous Curriculum Structures** and evaluation schemes, integrated with **Supabase** cloud database for saving and retrieving student calculation history.

---

## 🏛️ Supported Departments & Programs

The portal supports all engineering programs from First Year to Final Year (Semesters 1 through 8):

1. **Department of Humanities and Sciences** (First Year – Common to All Branches)
   - Semester 1 – Group A (Physics Group)
   - Semester 2 – Group B (Chemistry Group)
   - Semester 1 – Group B (Chemistry Group)
   - Semester 2 – Group A (Physics Group)
   - Semester 1 – CSBS (TCS Curriculum)
   - Semester 2 – CSBS (TCS Curriculum)
2. **Computer Science & Engineering (CSE)** (Semesters 3 to 8)
3. **Computer Science & Business Systems (CSBS)** (Semesters 3 to 8)
4. **Cyber Security** (Semesters 3 to 8)
5. **Electronics & Telecommunication Engineering (E&TC)** (Semesters 3 to 8)
6. **Electrical Engineering** (Semesters 3 to 8)
7. **Mechanical Engineering** (Semesters 3 to 8)
8. **Civil Engineering** (Semesters 3 to 8)
9. **Chemical Engineering** (Semesters 3 to 8)

---

## ⚡ Supabase Cloud Database Setup

This project is connected with [Supabase](https://supabase.com/) for cloud persistence of calculated grade cards and instant historical lookup by PRN.

### 1. Database Table Creation
In your Supabase project dashboard, open the **SQL Editor**, click **New Query**, paste the contents of [`supabase_schema.sql`](supabase_schema.sql), and click **Run**:

```sql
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

ALTER TABLE public.student_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert of student results"
    ON public.student_results FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow anonymous read of student results"
    ON public.student_results FOR SELECT USING (true);
```

### 2. Connect Your Project
In the website navbar, click the **Connect Supabase** pill:
- Enter your **Supabase Project URL** (e.g. `https://xyzcompany.supabase.co`).
- Enter your **Supabase Anon API Key** (`eyJhbGciOi...`).
- Click **Save & Connect**.
*(Credentials are safely retained locally and can also be pre-configured in `assets/supabaseConfig.js`).*

---

## 🎯 Key Features

- **Department Selection Logic**:
  - First Year students select **Department of Humanities and Sciences** to access the common engineering curriculum (Group A/B or CSBS FY).
  - From Second Year (S.Y. / Semester 3) onwards, students select their specific engineering department.
- **Autonomous Credit & Grading Rules**:
  - Theory evaluation: In-Semester Exam (ISE / 40) + End-Semester Exam (ESE / 60).
  - Practical evaluation: Continuous Lab Assessment (out of 100).
  - **Audit Courses**: Excluded from credit sum and SGPA computation ($Credits = 0$).
- **PRN Lookup**: Retrieve and display all previously calculated results for any student PRN.
- **Official Branding**: Official TKIET emblem, mobile-responsive layout, and print-ready marksheet format (`window.print()`).
- **Zero Config Vercel Deployment**: Fully ready for instant hosting.

---

## ☕ Java Core Application

A clean, easy-to-explain Java console implementation is included for academic evaluations and lab examinations:

```bash
# Compile
javac src/SGPACalculatorApp.java

# Run
java -cp src SGPACalculatorApp
```

---

## 🚀 Deploying to Vercel

1. Log in to [vercel.com](https://vercel.com/) with GitHub.
2. Click **Add New...** > **Project** and select `atharv-2410/tkiet-sgpa-calculator`.
3. Keep default settings (**Framework**: *Other*, **Root Directory**: `./`).
4. Click **Deploy**.
