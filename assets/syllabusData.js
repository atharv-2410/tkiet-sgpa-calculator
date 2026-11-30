const SYLLABUS_DB = {
  humanities: {
    name: "Department of Humanities and Sciences (First Year – Common to All Branches)",
    isFirstYear: true,
    batches: ["2026-27 (NEP Approved)", "2025-26", "2024-25"],
    years: {
      fy: {
        name: "First Year (F.Y. B.Tech)",
        semesters: {
          sem1_groupA: {
            name: "Semester 1 – Group A (Physics Group)",
            totalCredits: 21,
            subjects: [
              { code: "2601UFYEBSC101", name: "Engineering Physics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC101T", name: "Engineering Physics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEBSC102", name: "Engineering Mathematics-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC102T", name: "Engineering Mathematics-I Tutorial", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC103", name: "Basic Electrical and Electronics Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC103T", name: "Basic Electrical & Electronics Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC104", name: "Basic Civil Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC104T", name: "Basic Civil Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC105", name: "Computer Aided Engineering Drawing", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC105T", name: "Computer Aided Engineering Drawing Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEHSSM1061", name: "Communication Skills", type: "theory", credits: 1, iseMax: 40, eseMax: 60, electiveOptions: ["Communication Skills", "German Language I"] },
              { code: "2601UFYEHSSM1061T", name: "Communication Skills Lab", type: "lab", credits: 1, labMax: 100, electiveOptions: ["Communication Skills Lab", "German Language I Lab"] },
              { code: "2601UFYECC107T", name: "Artificial Intelligence & Cyber Security Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEVSEC108T", name: "Manufacturing Technique Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEMAC109A", name: "Democracy, Elections and Good Governance", type: "audit", credits: 0, isAudit: true }
            ]
          },
          sem2_groupB: {
            name: "Semester 2 – Group B (Chemistry Group)",
            totalCredits: 21,
            subjects: [
              { code: "2601UFYEBSC110", name: "Engineering Chemistry", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC110T", name: "Engineering Chemistry Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEBSC201", name: "Engineering Mathematics-II", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC201T", name: "Engineering Mathematics-II Tutorial", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEPCC111", name: "Computer Programming in C", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEPCC111T", name: "Computer Programming in C Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC112", name: "Engineering Mechanics", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC112T", name: "Engineering Mechanics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC113", name: "Basic Mechanical Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC113T", name: "Basic Mechanical Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEIKS114T", name: "Indian Knowledge System (IKS)", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEHSSM2021", name: "Employability Enhancement Skills", type: "theory", credits: 1, iseMax: 40, eseMax: 60, electiveOptions: ["Employability Enhancement Skills", "German Language II"] },
              { code: "2601UFYEHSSM2021T", name: "Employability Enhancement Skills Lab", type: "lab", credits: 1, labMax: 100, electiveOptions: ["Employability Enhancement Skills Lab", "German Language II Lab"] },
              { code: "2601UFYECC115T", name: "Inquisitive Learning", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem1_groupB: {
            name: "Semester 1 – Group B (Chemistry Group)",
            totalCredits: 21,
            subjects: [
              { code: "2601UFYEBSC110", name: "Engineering Chemistry", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC110T", name: "Engineering Chemistry Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEBSC102", name: "Engineering Mathematics-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC102T", name: "Engineering Mathematics-I Tutorial", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEPCC111", name: "Computer Programming in C", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEPCC111T", name: "Computer Programming in C Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC112", name: "Engineering Mechanics", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC112T", name: "Engineering Mechanics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC113", name: "Basic Mechanical Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC113T", name: "Basic Mechanical Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEIKS114T", name: "Indian Knowledge System (IKS)", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEHSSM1061", name: "Communication Skills", type: "theory", credits: 1, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEHSSM1061T", name: "Communication Skills Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEVSEC108T", name: "Manufacturing Technique Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem2_groupA: {
            name: "Semester 2 – Group A (Physics Group)",
            totalCredits: 21,
            subjects: [
              { code: "2601UFYEBSC101", name: "Engineering Physics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC101T", name: "Engineering Physics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEBSC201", name: "Engineering Mathematics-II", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEBSC201T", name: "Engineering Mathematics-II Tutorial", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC103", name: "Basic Electrical and Electronics Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC103T", name: "Basic Electrical & Electronics Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC104", name: "Basic Civil Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC104T", name: "Basic Civil Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEESC105", name: "Computer Aided Engineering Drawing", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEESC105T", name: "Computer Aided Engineering Drawing Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYEHSSM2021", name: "Employability Enhancement Skills", type: "theory", credits: 1, iseMax: 40, eseMax: 60 },
              { code: "2601UFYEHSSM2021T", name: "Employability Enhancement Skills Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYECC107T", name: "Artificial Intelligence & Cyber Security Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UFYECC115T", name: "Inquisitive Learning", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem1_csbs: {
            name: "Semester 1 – CSBS (TCS Curriculum)",
            totalCredits: 21,
            subjects: [
              { code: "2601UCBSBSC102", name: "Introductory Topics in Statistics, Probability and Calculus", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSBSC105", name: "Physics for Computing Science", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSBSC105T", name: "Physics for Computing Science Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSESC101", name: "Discrete Mathematics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSESC103", name: "Fundamentals of Computer Science", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSESC103P", name: "Fundamentals of Computer Science Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSESC104", name: "Principles of Electrical Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSESC104P", name: "Principles of Electrical Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSHSM106", name: "Business Communication & Value Science - I", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSHSM106T", name: "Business Communication & Value Science - I Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem2_csbs: {
            name: "Semester 2 – CSBS (TCS Curriculum)",
            totalCredits: 21,
            subjects: [
              { code: "2601UCBSBSC201", name: "Linear Algebra", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSBSC202", name: "Statistical Methods", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSBSC202T", name: "Statistical Methods Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSESC204", name: "Principles of Electronics Engineering", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSESC204P", name: "Principles of Electronics Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSPCC203", name: "Data Structures and Algorithms", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSPCC203P", name: "Data Structures and Algorithms Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSCC205", name: "Fundamentals of Economics", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSHSSM206", name: "Business Communication & Value Science - II", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "2601UCBSHSSM206T", name: "Business Communication & Value Science - II Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "2601UCBSVSEC207T", name: "Web Designing", type: "lab", credits: 1, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  csbs: {
    name: "Computer Science & Business Systems (CSBS)",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. CSBS)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CBS301", name: "Computational Statistics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS302", name: "Object Oriented Programming (Java/C++)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS303", name: "Software Engineering & Agile", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS304", name: "Discrete Mathematical Structures", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS305", name: "Computer Organization & Architecture", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS301P", name: "Computational Statistics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CBS302P", name: "Object Oriented Programming Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CBS303P", name: "Software Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGHSS-CBS306", name: "Business Communication & Value Science - III", type: "theory", credits: 2, iseMax: 40, eseMax: 60 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. CSBS)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CBS401", name: "Operating Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS402", name: "Database Management Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS403", name: "Software Design with UML", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS404", name: "Formal Language & Automata Theory", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGHSS-CBS405", name: "Marketing Research & Management", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS401P", name: "Operating Systems Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CBS402P", name: "Database Management Systems Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CBS403P", name: "Software Design Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGHSS-CBS406", name: "Business Communication & Value Science - IV", type: "theory", credits: 2, iseMax: 40, eseMax: 60 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. CSBS)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CBS501", name: "Design and Analysis of Algorithms", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS502", name: "Compiler Design", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "23UGHSS-CBS503", name: "Fundamentals of Management", type: "theory", credits: 2, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC-CBS504", name: "Program Elective-I", type: "theory", credits: 2, iseMax: 40, eseMax: 60, electiveOptions: ["Cloud Computing", "Software Quality Assurance", "Information Retrieval"] },
              { code: "23UGMDM-CBS505", name: "MDM-3 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Machine Learning", "Full Stack Web Development", "Cyber Security Fundamentals"] },
              { code: "23UGOE-CBS506", name: "Open Elective (OE-2)", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Cyber Law & Ethics", "Renewable Energy Sources", "Industrial Robotics"] },
              { code: "23UGPCC-CBS501P", name: "DAA Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CBS502P", name: "Compiler Design Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CBS507P", name: "Java Programming Lab", type: "lab", credits: 3, labMax: 100 },
              { code: "23UGPEC-CBS504P", name: "Program Elective Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. CSBS)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CBS601", name: "Artificial Intelligence & Machine Learning", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS602", name: "Computer Networks & Protocols", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGHSS-CBS603", name: "Financial Management & Accounting", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC-CBS604", name: "Program Elective-II", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Data Mining & Warehousing", "Mobile Application Development", "Internet of Things"] },
              { code: "23UGMDM-CBS605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Deep Learning Fundamentals", "Digital Marketing", "Business Analytics"] },
              { code: "23UGPCC-CBS601P", name: "AI & ML Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CBS602P", name: "Computer Networks Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CBS606", name: "Mini Project / Domain Training", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year CSBS)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-CBS701", name: "Cloud, Microservices & DevOps", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CBS702", name: "Enterprise Architecture & Information Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC-CBS703", name: "Professional Elective-III", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Big Data Analytics", "Natural Language Processing", "Quantum Computing"] },
              { code: "23UGOE-CBS704", name: "Open Elective-III", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Supply Chain Analytics", "FinTech & Blockchain", "Project Management"] },
              { code: "23UGPCC-CBS701P", name: "Cloud & DevOps Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-CBS705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-CBS706", name: "Summer Internship / Field Training", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year CSBS)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-CBS801", name: "Business Strategy & Analytics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC-CBS802", name: "Professional Elective-IV", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Generative AI & LLMs", "Robotic Process Automation", "Social Network Analysis"] },
              { code: "23UGPEC-CBS803", name: "Professional Elective-V", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Cyber Forensics", "Behavioral Economics", "Reinforcement Learning"] },
              { code: "23UGPW-CBS804", name: "Major Project Phase-II / Capstone Internship", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  cse: {
    name: "Computer Science & Engineering (CSE)",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. CSE)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CSE301", name: "Discrete Mathematical Structures", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE302", name: "Digital Systems and Microprocessors", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE303", name: "Data Structures", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE304", name: "Computer Organization & Architecture", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE305", name: "Software Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE302P", name: "Digital Systems Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CSE303P", name: "Data Structures Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CSE306P", name: "Object Oriented Programming (C++/Java) Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CSE307P", name: "Linux & Shell Scripting Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. CSE)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CSE401", name: "Formal Language and Automata Theory", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE402", name: "Operating Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE403", name: "Computer Networks", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE404", name: "Advanced Data Structures & Algorithms", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-CSE405", name: "Mathematics for Machine Learning", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE402P", name: "Operating Systems Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CSE403P", name: "Computer Networks Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CSE404P", name: "Advanced Data Structures Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGVSE-CSE406P", name: "Web Technology Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. CSE)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CSE501", name: "Java Programming", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE502", name: "Database Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE503", name: "Computer Algorithms", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-CSE504-X", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["System Software and Compiler Design", "Cryptography and Network Security", "UNIX and Shell Scripting"] },
              { code: "23UGMDM3-CSE505", name: "Fundamentals of Machine Learning (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-CSE506-1", name: "Cyber Security and Cyber Laws (OE-2)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE501P", name: "Java Programming Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CSE502P", name: "Database Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CSE503T", name: "Computer Algorithms Tutorial/Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPEC1-CSE504-XP", name: "Program Elective-I Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. CSE)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CSE601", name: "Artificial Intelligence", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE602", name: "Cloud Computing", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE603", name: "Object Oriented Analysis and Design", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-CSE604-X", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Mobile Application Development", "Internet of Things", "Data Mining & Warehousing"] },
              { code: "23UGMDM4-CSE605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Deep Learning", "Software Testing & Automation", "Full Stack Development"] },
              { code: "23UGPCC-CSE601P", name: "Artificial Intelligence Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CSE602P", name: "Cloud Computing Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CSE606", name: "Mini Project", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year CSE)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-CSE701", name: "Distributed Systems & Cloud Architecture", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CSE702", name: "High Performance Computing", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-CSE703-X", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Deep Learning & Computer Vision", "Blockchain Technology", "Software Project Management"] },
              { code: "23UGOE4-CSE704-X", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Information Security", "Optimization Techniques", "Operations Research"] },
              { code: "23UGPCC-CSE701P", name: "Distributed Systems Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-CSE705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-CSE706", name: "Industrial Internship / Training", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year CSE)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-CSE801", name: "Big Data Analytics & Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-CSE802-X", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Natural Language Processing", "Quantum Computing", "Robotics & Embedded AI"] },
              { code: "23UGPEC5-CSE803-X", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Cyber Forensics", "Augmented & Virtual Reality", "Autonomous Systems"] },
              { code: "23UGPW-CSE804", name: "Major Project Phase-II / Capstone", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  cyber: {
    name: "Cyber Security",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. Cyber Security)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CYS301", name: "Data Structures & Algorithms", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS302", name: "Foundations of Cyber Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS303", name: "Digital Logic and Computer Architecture", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS304", name: "Discrete Mathematics & Graph Theory", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS305", name: "Python Programming for Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS301P", name: "Data Structures Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CYS302P", name: "Cyber Security Tools Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CYS305P", name: "Python Security Scripting Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CYS306P", name: "Linux Administration Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. Cyber Security)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CYS401", name: "Operating Systems & System Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS402", name: "Database Security & Management", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS403", name: "Computer Networks & Network Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS404", name: "Applied Cryptography", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-CYS405", name: "Number Theory and Cryptographic Algorithms", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS401P", name: "OS & System Security Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CYS402P", name: "Database Security Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CYS403P", name: "Network Security Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CYS404P", name: "Cryptography Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. Cyber Security)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CYS501", name: "Ethical Hacking & Penetration Testing", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS502", name: "Web Application & API Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS503", name: "Secure Software Development (DevSecOps)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-CYS504", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Wireless & Mobile Security", "Malware Analysis", "Database Security"] },
              { code: "23UGMDM3-CYS505", name: "Machine Learning in Cyber Security (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-CYS506", name: "Open Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Intellectual Property Rights & Cyber Law", "Cloud Infrastructure"] },
              { code: "23UGPCC-CYS501P", name: "Ethical Hacking Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CYS502P", name: "Web App Security Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPEC1-CYS504P", name: "Program Elective-1 Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. Cyber Security)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CYS601", name: "Digital Forensics & Incident Response", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS602", name: "Cloud & Virtualization Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS603", name: "Security Architecture & Trust Models", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-CYS604", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["IoT Security", "Blockchain & Distributed Ledgers", "Threat Intelligence"] },
              { code: "23UGMDM4-CYS605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Deep Learning for Cyber Security", "Data Science Fundamentals"] },
              { code: "23UGPCC-CYS601P", name: "Digital Forensics Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CYS602P", name: "Cloud Security Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CYS606", name: "Mini Project (Security Domain)", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year Cyber Security)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-CYS701", name: "Security Operations Center (SOC) Management", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CYS702", name: "Critical Infrastructure & SCADA Security", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-CYS703", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Reverse Engineering & Exploit Development", "Identity & Access Management", "Quantum Safe Cryptography"] },
              { code: "23UGOE4-CYS704", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Disaster Recovery & Business Continuity", "AI Ethics"] },
              { code: "23UGPCC-CYS701P", name: "SOC Simulation Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-CYS705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-CYS706", name: "Cyber Security Internship / Field Training", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year Cyber Security)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-CYS801", name: "Cyber Crime Investigation & Laws", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-CYS802", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Advanced Threat Hunting", "Zero Trust Architecture", "Hardware Security"] },
              { code: "23UGPEC5-CYS803", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Autonomous Vehicle Security", "Dark Web Monitoring", "Cyber Threat Intelligence"] },
              { code: "23UGPW-CYS804", name: "Major Project Phase-II / Industry Capstone", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  etc: {
    name: "Electronics & Telecommunication Engineering (E&TC)",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. E&TC)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ETC301", name: "Electronic Devices & Circuits", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC302", name: "Digital System Design", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC303", name: "Network Theory & Circuit Analysis", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-ETC304", name: "Engineering Mathematics-III", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC305", name: "Signals and Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC301P", name: "Electronic Devices Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-ETC302P", name: "Digital System Design Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ETC303P", name: "Circuit Simulation Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGVSE-ETC306P", name: "PCB Design and Prototyping Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. E&TC)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ETC401", name: "Analog Communication Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC402", name: "Linear Integrated Circuits", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC403", name: "Microcontrollers & Embedded Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC404", name: "Electromagnetic Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC405", name: "Control Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC401P", name: "Analog Communication Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ETC402P", name: "Linear Integrated Circuits Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ETC403P", name: "Microcontrollers Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGVSE-ETC406P", name: "Embedded C & Arduino Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. E&TC)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ETC501", name: "Digital Communication Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC502", name: "Digital Signal Processing", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC503", name: "Antennas and Wave Propagation", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-ETC504", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Information Theory and Coding", "Power Electronics", "Biomedical Instrumentation"] },
              { code: "23UGMDM3-ETC505", name: "Sensors & Actuators in IoT (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-ETC506", name: "Open Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Consumer Electronics", "Automotive Electronics"] },
              { code: "23UGPCC-ETC501P", name: "Digital Communication Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ETC502P", name: "DSP & MATLAB Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-ETC507", name: "Mini Project Phase-I", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. E&TC)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ETC601", name: "CMOS VLSI Design", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC602", name: "Microwave Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC603", name: "Optical Fiber Communication", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-ETC604", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Wireless Sensor Networks", "Audio & Video Processing", "Nano Electronics"] },
              { code: "23UGMDM4-ETC605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Embedded Linux & RTOS", "Deep Learning for Signals"] },
              { code: "23UGPCC-ETC601P", name: "VLSI Design & Cadence Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-ETC602P", name: "Microwave & Optical Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-ETC606", name: "Mini Project Phase-II", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year E&TC)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-ETC701", name: "Wireless & 5G Mobile Communication", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ETC702", name: "Embedded Systems and ARM Architecture", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-ETC703", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Satellite Communication", "Artificial Neural Networks", "RF Circuit Design"] },
              { code: "23UGOE4-ETC704", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Smart Grid Technologies", "Industrial Automation"] },
              { code: "23UGPCC-ETC701P", name: "Wireless Comm & ARM Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-ETC705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-ETC706", name: "Industrial Training / Internship", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year E&TC)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-ETC801", name: "Radar and Navigation Aids", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-ETC802", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["MIMO Wireless Systems", "Software Defined Radio", "Biomedical Signal Processing"] },
              { code: "23UGPEC5-ETC803", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Autonomous Drone Systems", "Optoelectronic Devices", "Telecom Network Management"] },
              { code: "23UGPW-ETC804", name: "Major Project Phase-II", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  electrical: {
    name: "Electrical Engineering",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. Electrical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ELE301", name: "Electrical Circuit Analysis", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE302", name: "Analog Electronics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE303", name: "DC Machines and Transformers", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE304", name: "Electrical Measurements and Instrumentation", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-ELE305", name: "Engineering Mathematics-III", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE302P", name: "Analog Electronics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ELE303P", name: "DC Machines & Transformers Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-ELE304P", name: "Electrical Measurements Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGVSE-ELE306P", name: "MATLAB & Simulink for Electrical Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. Electrical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ELE401", name: "Power Systems-I (Generation & Transmission)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE402", name: "AC Electrical Machines (Induction & Synchronous)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE403", name: "Digital Electronics and Microcontrollers", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE404", name: "Control Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE405", name: "Electromagnetic Fields & Waves", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE401P", name: "Power Systems Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ELE402P", name: "AC Machines Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-ELE403P", name: "Digital & Microcontroller Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ELE404P", name: "Control Systems Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. Electrical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ELE501", name: "Power Systems-II (Analysis & Stability)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE502", name: "Power Electronics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE503", name: "Signals and Systems in Electrical", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-ELE504", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Special Electrical Machines", "Wind & Solar Energy Systems", "Electronic Instrumentation"] },
              { code: "23UGMDM3-ELE505", name: "Electric Vehicle Fundamentals (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-ELE506", name: "Open Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Energy Management & Auditing", "Industrial Safety"] },
              { code: "23UGPCC-ELE501P", name: "Power System Simulation Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ELE502P", name: "Power Electronics Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPEC1-ELE504P", name: "Program Elective Lab", type: "lab", credits: 1, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. Electrical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-ELE601", name: "Switchgear and Protection", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE602", name: "Electric Drives and Control", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE603", name: "Power Quality and FACTS", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-ELE604", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["HVDC Transmission", "Microgrid Architecture", "PLC & SCADA Automation"] },
              { code: "23UGMDM4-ELE605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Battery Management Systems", "Artificial Intelligence for Power Systems"] },
              { code: "23UGPCC-ELE601P", name: "Switchgear & Protection Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-ELE602P", name: "Electric Drives Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPWP-ELE606", name: "Mini Project", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year Electrical)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-ELE701", name: "High Voltage Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-ELE702", name: "Smart Grid Technologies", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-ELE703", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Advanced Power Electronics", "Restructured Power Systems", "Substation Automation"] },
              { code: "23UGOE4-ELE704", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Renewable Energy Technologies", "Reliability Engineering"] },
              { code: "23UGPCC-ELE701P", name: "High Voltage & Smart Grid Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-ELE705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-ELE706", name: "Internship / Practical Training", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year Electrical)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-ELE801", name: "Electrical Energy Conservation & Auditing", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-ELE802", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Electric and Hybrid Vehicles", "Digital Protection of Power Systems", "Distributed Energy Resources"] },
              { code: "23UGPEC5-ELE803", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Power System Dynamics", "Illumination Engineering", "Modern Control Systems"] },
              { code: "23UGPW-ELE804", name: "Major Project Phase-II", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  mechanical: {
    name: "Mechanical Engineering",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. Mechanical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-MEC301", name: "Engineering Thermodynamics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC302", name: "Fluid Mechanics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC303", name: "Manufacturing Processes", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC304", name: "Material Science and Metallurgy", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-MEC305", name: "Applied Mathematics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC302P", name: "Fluid Mechanics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-MEC303P", name: "Manufacturing Workshop Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-MEC304P", name: "Material Testing & Metallurgy Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGVSE-MEC306P", name: "Computer Aided Machine Drawing (AutoCAD/Creo)", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. Mechanical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-MEC401", name: "Strength of Materials", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC402", name: "Theory of Machines-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC403", name: "Thermal Engineering & IC Engines", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC404", name: "Fluid Machines and Hydraulic Power", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC405", name: "Machining Processes & Machine Tools", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC401P", name: "Strength of Materials Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-MEC402P", name: "Theory of Machines Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-MEC403P", name: "Thermal Engineering Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGVSE-MEC406P", name: "CNC Programming & 3D Printing Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. Mechanical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-MEC501", name: "Design of Machine Elements", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC502", name: "Heat and Mass Transfer", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC503", name: "Theory of Machines-II", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-MEC504", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Renewable Energy Sources", "Composite Materials", "Tool Engineering"] },
              { code: "23UGMDM3-MEC505", name: "Robotics and Automation (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-MEC506", name: "Open Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Industrial Safety & Hazard Management", "Supply Chain Management"] },
              { code: "23UGPCC-MEC501P", name: "Machine Design Drawing Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-MEC502P", name: "Heat Transfer Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-MEC507", name: "Mini Project & Product Development", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. Mechanical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-MEC601", name: "CAD/CAM/CAE Technologies", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC602", name: "Metrology and Quality Control", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC603", name: "Mechatronics Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-MEC604", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Refrigeration and Air Conditioning", "Gas Turbines & Jet Propulsion", "Design of Transmission Systems"] },
              { code: "23UGMDM4-MEC605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Computational Fluid Dynamics (CFD)", "Additive Manufacturing"] },
              { code: "23UGPCC-MEC601P", name: "CAD/CAM/CAE Lab (ANSYS/SolidWorks)", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-MEC602P", name: "Metrology & Mechatronics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-MEC606", name: "Mini Project Phase-II", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year Mechanical)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-MEC701", name: "Finite Element Analysis (FEA)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-MEC702", name: "Industrial Engineering & Operations Research", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-MEC703", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Automobile Engineering", "Tribology & Bearing Design", "Power Plant Engineering"] },
              { code: "23UGOE4-MEC704", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Total Quality Management (TQM)", "Energy Conservation"] },
              { code: "23UGPCC-MEC701P", name: "FEA Simulation Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-MEC705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-MEC706", name: "Industrial Internship / In-plant Training", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year Mechanical)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-MEC801", name: "Power Plant Engineering & Renewable Systems", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-MEC802", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Hybrid and Electric Vehicles", "Cryogenics Engineering", "Advanced Manufacturing Technology"] },
              { code: "23UGPEC5-MEC803", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Piping Engineering", "Nanotechnology", "Computational Heat Transfer"] },
              { code: "23UGPW-MEC804", name: "Major Project Phase-II", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  civil: {
    name: "Civil Engineering",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. Civil)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CIV301", name: "Surveying and Geomatics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV302", name: "Mechanics of Solids", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV303", name: "Building Construction and Materials", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV304", name: "Fluid Mechanics-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-CIV305", name: "Engineering Mathematics-III", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV301P", name: "Surveying Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CIV302P", name: "Material Testing Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CIV304P", name: "Fluid Mechanics Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGVSE-CIV306P", name: "Building Planning & Drawing Lab (AutoCAD)", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. Civil)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CIV401", name: "Structural Analysis-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV402", name: "Concrete Technology", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV403", name: "Fluid Mechanics-II (Open Channel Flow)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV404", name: "Engineering Geology", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV405", name: "Geotechnical Engineering-I (Soil Mechanics)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV402P", name: "Concrete Technology Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CIV403P", name: "Hydraulics Machinery Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CIV404P", name: "Engineering Geology Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CIV405P", name: "Geotechnical Engineering Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGVSE-CIV406P", name: "Survey Camp & Total Station Workshop", type: "lab", credits: 1, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. Civil)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CIV501", name: "Design of Steel Structures (LSM)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV502", name: "Structural Analysis-II", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV503", name: "Environmental Engineering-I (Water Supply)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-CIV504", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Advanced Foundation Engineering", "Hydrology and Water Resources", "Pavement Design"] },
              { code: "23UGMDM3-CIV505", name: "GIS and Remote Sensing (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-CIV506", name: "Open Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Disaster Management", "Green Buildings & Sustainable Design"] },
              { code: "23UGPCC-CIV501P", name: "Steel Structure Drawing & Design Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CIV503P", name: "Environmental Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CIV507", name: "Mini Project / Field Investigation", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. Civil)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CIV601", name: "Design of Reinforced Concrete Structures", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV602", name: "Environmental Engineering-II (Wastewater)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV603", name: "Transportation Engineering (Highways & Traffic)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-CIV604", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Advanced Geotechnical Engineering", "Bridge Engineering", "Traffic Engineering & Management"] },
              { code: "23UGMDM4-CIV605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Smart Cities Planning", "Computational Structural Analysis (STAAD Pro)"] },
              { code: "23UGPCC-CIV601P", name: "RCC Design & Drawing Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CIV603P", name: "Transportation Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CIV606", name: "Structural Design Project / Mini Project", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year Civil)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-CIV701", name: "Quantity Surveying, Estimating & Valuation", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CIV702", name: "Irrigation and Hydraulic Structures", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-CIV703", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Construction Management & Equipment", "Earthquake Resistant Design", "Ground Improvement Techniques"] },
              { code: "23UGOE4-CIV704", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Infrastructure Planning & Finance", "Waste Management Technologies"] },
              { code: "23UGPCC-CIV701P", name: "Estimating and Valuation Project Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-CIV705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-CIV706", name: "Industrial Site Training / Internship", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year Civil)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-CIV801", name: "Construction Economics & Project Management", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-CIV802", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Pre-stressed Concrete", "Town and Country Planning", "Water Power Engineering"] },
              { code: "23UGPEC5-CIV803", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Urban Hydrology", "Air Pollution and Control", "Advanced Surveying using Drones/GPS"] },
              { code: "23UGPW-CIV804", name: "Major Project Phase-II", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  },

  chemical: {
    name: "Chemical Engineering",
    batches: ["2026-27 (NEP)", "2025-26", "2024-25"],
    years: {
      sy: {
        name: "Second Year (S.Y. B.Tech)",
        semesters: {
          sem3: {
            name: "Semester 3 (S.Y. Chemical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CHE301", name: "Fluid Flow Operations", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE302", name: "Chemical Engineering Thermodynamics-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE303", name: "Mechanical Operations", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE304", name: "Process Calculations & Stoichiometry", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-CHE305", name: "Advanced Chemistry for Chemical Engineers", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE301P", name: "Fluid Flow Operations Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CHE303P", name: "Mechanical Operations Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGBSC-CHE305P", name: "Chemistry Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGVSE-CHE306P", name: "Process Simulation (DWSIM/Aspen) Lab", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem4: {
            name: "Semester 4 (S.Y. Chemical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CHE401", name: "Heat Transfer Operations", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE402", name: "Chemical Engineering Thermodynamics-II", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE403", name: "Chemical Reaction Engineering-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE404", name: "Mass Transfer Operations-I", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGBSC-CHE405", name: "Applied Mathematics in Chemical Engineering", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE401P", name: "Heat Transfer Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CHE403P", name: "Reaction Engineering Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPCC-CHE404P", name: "Mass Transfer Operations-I Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGVSE-CHE406P", name: "Computational Methods for Chemical Engineers", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      ty: {
        name: "Third Year (T.Y. B.Tech)",
        semesters: {
          sem5: {
            name: "Semester 5 (T.Y. Chemical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CHE501", name: "Mass Transfer Operations-II (Separation Processes)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE502", name: "Chemical Reaction Engineering-II (Heterogeneous)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE503", name: "Process Instrumentation and Dynamics", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC1-CHE504", name: "Program Elective-1", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Polymer Science and Technology", "Petroleum Refining Operations", "Corrosion Engineering"] },
              { code: "23UGMDM3-CHE505", name: "Industrial Safety and Hazardous Waste (MDM-3)", type: "theory", credits: 4, iseMax: 40, eseMax: 60 },
              { code: "23UGOE2-CHE506", name: "Open Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Pollution Control Technologies", "Renewable Fuels"] },
              { code: "23UGPCC-CHE501P", name: "Mass Transfer Operations-II Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CHE503P", name: "Process Instrumentation Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CHE507", name: "Process Design & Mini Project", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem6: {
            name: "Semester 6 (T.Y. Chemical)",
            totalCredits: 21,
            subjects: [
              { code: "23UGPCC-CHE601", name: "Chemical Process Equipment Design (CPED)", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE602", name: "Transport Phenomena", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE603", name: "Plant Utilities and Energy Conservation", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC2-CHE604", name: "Program Elective-2", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Biochemical Engineering", "Membrane Separation Processes", "Nanomaterials & Synthesis"] },
              { code: "23UGMDM4-CHE605", name: "MDM-4 Course", type: "theory", credits: 4, iseMax: 40, eseMax: 60, electiveOptions: ["Advanced Process Optimization", "Industrial Effluent Treatment"] },
              { code: "23UGPCC-CHE601P", name: "Equipment Design & Drawing Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPCC-CHE603P", name: "Plant Utilities Simulation Lab", type: "lab", credits: 1, labMax: 100 },
              { code: "23UGPWP-CHE606", name: "Chemical Synthesis Mini Project", type: "lab", credits: 2, labMax: 100 }
            ]
          }
        }
      },
      final: {
        name: "Final Year (B.Tech)",
        semesters: {
          sem7: {
            name: "Semester 7 (Final Year Chemical)",
            totalCredits: 20,
            subjects: [
              { code: "23UGPCC-CHE701", name: "Process Modeling and Simulation", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPCC-CHE702", name: "Chemical Process Economics & Plant Design", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC3-CHE703", name: "Program Elective-3", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Petrochemical Technology", "Catalysis and Catalytic Reactors", "Advanced Thermodynamics"] },
              { code: "23UGOE4-CHE704", name: "Open Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Industrial Hazards & Risk Analysis", "Alternative Energy Sources"] },
              { code: "23UGPCC-CHE701P", name: "Process Modeling & Simulation Lab", type: "lab", credits: 2, labMax: 100 },
              { code: "23UGPW-CHE705", name: "Major Project Phase-I", type: "lab", credits: 4, labMax: 100 },
              { code: "23UGINT-CHE706", name: "Chemical In-Plant Training / Internship", type: "lab", credits: 2, labMax: 100 }
            ]
          },
          sem8: {
            name: "Semester 8 (Final Year Chemical)",
            totalCredits: 18,
            subjects: [
              { code: "23UGPCC-CHE801", name: "Industrial Pollution Abatement & Waste Management", type: "theory", credits: 3, iseMax: 40, eseMax: 60 },
              { code: "23UGPEC4-CHE802", name: "Program Elective-4", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Green Chemistry and Sustainable Processes", "Fertilizer Technology", "Nuclear Chemical Engineering"] },
              { code: "23UGPEC5-CHE803", name: "Program Elective-5", type: "theory", credits: 3, iseMax: 40, eseMax: 60, electiveOptions: ["Process Intensification", "Scale-Up Methods", "Piping and Instrumentation in Plants"] },
              { code: "23UGPW-CHE804", name: "Major Project Phase-II", type: "lab", credits: 9, labMax: 100 }
            ]
          }
        }
      }
    }
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { SYLLABUS_DB };
}
