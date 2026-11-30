# TKIET Universal B.Tech SGPA Calculator

Official Academic SGPA (Semester Grade Point Average) calculator for students of **Tatyasaheb Kore Institute of Engineering & Technology (TKIET), Warananagar** (Autonomous, affiliated to Warana University).

Built in accordance with the official **NEP 2020 Autonomous Curriculum Structures** and evaluation schemes.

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

## 🎯 Key Features

- **Department Selection Logic**:
  - First Year students select **Department of Humanities and Sciences** to access the common engineering curriculum (Group A/B or CSBS FY).
  - From Second Year (S.Y. / Semester 3) onwards, students select their specific engineering department.
- **Official Autonomous Grading Rules**:
  - Theory evaluation: In-Semester Exam (ISE / 40) + End-Semester Exam (ESE / 60).
  - Practical evaluation: Continuous Lab Assessment (out of 100).
  - Grade Points ($GP$): $90+\to 10\,(O)$, $80-89\to 9\,(A+)$, $70-79\to 8\,(A)$, $60-69\to 7\,(B+)$, $50-59\to 6\,(B)$, $40-49\to 5\,(C)$, $<40\to 0\,(F)$.
  - **Audit Courses**: Excluded from credit sum and SGPA computation ($Credits = 0$).
- **Formula**:
  $$\text{SGPA} = \frac{\sum (\text{Credits}_i \times \text{Grade Point}_i)}{\sum \text{Credits}_i}$$
- **Centralized Database**: `assets/syllabusData.js` provides a scalable structure (`Department` $\to$ `Batch` $\to$ `Year` $\to$ `Semester` $\to$ `Subjects`).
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

Choose from:
- `1`: First Year (Department of Humanities and Sciences - Group A)
- `2`: Computer Science & Business Systems (CSBS Sem V)
- `3`: Computer Science & Engineering (CSE Sem V)

---

## 🚀 Deploying to Vercel

1. Log in to [vercel.com](https://vercel.com/) with GitHub.
2. Click **Add New...** > **Project** and select `atharv-2410/tkiet-sgpa-calculator`.
3. Keep default settings (**Framework**: *Other*, **Root Directory**: `./`).
4. Click **Deploy**.
