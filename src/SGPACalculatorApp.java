import java.util.ArrayList;
import java.util.Scanner;

class Subject {
    String code;
    String name;
    int credits;
    double marks;
    boolean isAudit;

    public Subject(String code, String name, int credits, double marks, boolean isAudit) {
        this.code = code;
        this.name = name;
        this.credits = credits;
        this.marks = marks;
        this.isAudit = isAudit;
    }

    public int getGradePoint() {
        if (isAudit) return 0;
        if (marks >= 90) return 10;
        if (marks >= 80) return 9;
        if (marks >= 70) return 8;
        if (marks >= 60) return 7;
        if (marks >= 50) return 6;
        if (marks >= 40) return 5;
        return 0;
    }

    public String getGrade() {
        if (isAudit) return "SATISFACTORY";
        int gp = getGradePoint();
        if (gp == 10) return "O";
        if (gp == 9) return "A+";
        if (gp == 8) return "A";
        if (gp == 7) return "B+";
        if (gp == 6) return "B";
        if (gp == 5) return "C";
        return "F";
    }

    public double getCreditPoints() {
        if (isAudit) return 0.0;
        return getGradePoint() * credits;
    }
}

class Student {
    String name;
    String prn;
    String department;
    String semester;
    ArrayList<Subject> subjects = new ArrayList<>();

    public Student(String name, String prn, String department, String semester) {
        this.name = name;
        this.prn = prn;
        this.department = department;
        this.semester = semester;
    }

    public void addSubject(Subject s) {
        subjects.add(s);
    }
}

public class SGPACalculatorApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("TKIET WARANANAGAR - UNIVERSAL B.TECH SGPA CALCULATOR");
        System.out.println("1. First Year (Department of Humanities and Sciences - Group A)");
        System.out.println("2. Computer Science & Business Systems (CSBS - Sem V)");
        System.out.println("3. Computer Science & Engineering (CSE - Sem V)");
        System.out.print("Select Program (1, 2, or 3, default is 1): ");
        String opt = sc.nextLine().trim();

        Student student;

        if (opt.equals("2")) {
            student = new Student("Pranav Bhagat", "202201040001", "Computer Science & Business Systems", "Semester V");
            student.addSubject(new Subject("23UGPCC-CBS501", "Design and Analysis of Algorithms", 2, 82, false));
            student.addSubject(new Subject("23UGPCC-CBS502", "Compiler Design", 2, 88, false));
            student.addSubject(new Subject("23UGHSS-CBS503", "Fundamentals of Management", 2, 77, false));
            student.addSubject(new Subject("23UGPEC-CBS504", "Program Elective-I (Cloud Comp)", 2, 85, false));
            student.addSubject(new Subject("23UGMDM-CBS505", "MDM-3 (Machine Learning)", 4, 93, false));
            student.addSubject(new Subject("23UGOE-CBS506", "Open Elective (Cyber Security)", 3, 82, false));
            student.addSubject(new Subject("23UGPCC-CBS501P", "DAA Lab", 1, 88, false));
            student.addSubject(new Subject("23UGPCC-CBS502P", "Compiler Design Lab", 1, 91, false));
            student.addSubject(new Subject("23UGPCC-CBS507P", "Java Programming Lab", 3, 95, false));
            student.addSubject(new Subject("23UGPEC-CBS504P", "Program Elective Lab", 1, 85, false));
        } else if (opt.equals("3")) {
            student = new Student("Engineering Student", "202201040002", "Computer Science & Engineering", "Semester V");
            student.addSubject(new Subject("23UGPCC-CSE501", "Java Programming", 3, 88, false));
            student.addSubject(new Subject("23UGPCC-CSE502", "Database Engineering", 3, 85, false));
            student.addSubject(new Subject("23UGPCC-CSE503", "Computer Algorithms", 3, 82, false));
            student.addSubject(new Subject("23UGPEC1-CSE504", "Program Elective-1", 3, 86, false));
            student.addSubject(new Subject("23UGMDM3-CSE505", "Fundamentals of Machine Learning", 4, 91, false));
            student.addSubject(new Subject("23UGOE2-CSE506", "Cyber Security and Cyber Laws", 3, 84, false));
            student.addSubject(new Subject("23UGPCC-CSE501P", "Java Programming Lab", 2, 92, false));
            student.addSubject(new Subject("23UGPCC-CSE502P", "Database Engineering Lab", 1, 90, false));
            student.addSubject(new Subject("23UGPCC-CSE503T", "Computer Algorithms Tutorial", 1, 88, false));
            student.addSubject(new Subject("23UGPEC1-CSE504P", "Program Elective-1 Lab", 1, 85, false));
        } else {
            student = new Student("First Year Student", "202601000001", "Department of Humanities and Sciences", "Semester 1 (Group A - Physics Group)");
            student.addSubject(new Subject("2601UFYEBSC101", "Engineering Physics", 3, 85, false));
            student.addSubject(new Subject("2601UFYEBSC101T", "Engineering Physics Lab", 1, 90, false));
            student.addSubject(new Subject("2601UFYEBSC102", "Engineering Mathematics-I", 3, 88, false));
            student.addSubject(new Subject("2601UFYEBSC102T", "Engineering Mathematics-I Tutorial", 1, 92, false));
            student.addSubject(new Subject("2601UFYEESC103", "Basic Electrical and Electronics Engineering", 2, 82, false));
            student.addSubject(new Subject("2601UFYEESC103T", "Basic Electrical & Electronics Lab", 1, 86, false));
            student.addSubject(new Subject("2601UFYEESC104", "Basic Civil Engineering", 2, 80, false));
            student.addSubject(new Subject("2601UFYEESC104T", "Basic Civil Engineering Lab", 1, 88, false));
            student.addSubject(new Subject("2601UFYEESC105", "Computer Aided Engineering Drawing", 2, 84, false));
            student.addSubject(new Subject("2601UFYEESC105T", "Computer Aided Drawing Lab", 1, 89, false));
            student.addSubject(new Subject("2601UFYEHSSM1061", "Communication Skills", 1, 83, false));
            student.addSubject(new Subject("2601UFYEHSSM1061T", "Communication Skills Lab", 1, 90, false));
            student.addSubject(new Subject("2601UFYECC107T", "AI & Cyber Security Lab", 1, 94, false));
            student.addSubject(new Subject("2601UFYEVSEC108T", "Manufacturing Technique Lab", 1, 88, false));
            student.addSubject(new Subject("2601UFYEMAC109A", "Democracy, Elections & Good Governance", 0, 100, true));
        }

        printResult(student);
        sc.close();
    }

    static void printResult(Student student) {
        double totalPoints = 0;
        int totalCredits = 0;

        System.out.println("\n=========================================================================");
        System.out.println("SWVSM'S TKIET WARANANAGAR - AUTONOMOUS B.TECH SGPA MARKSHEET");
        System.out.println("Department: " + student.department);
        System.out.println("Semester  : " + student.semester);
        System.out.println("Student   : " + student.name + " | PRN: " + student.prn);
        System.out.println("=========================================================================");
        System.out.printf("%-16s | %-32s | %-5s | %-4s | %-5s | %s%n", "Code", "Subject", "Marks", "Cred", "Grade", "Points");
        System.out.println("-------------------------------------------------------------------------");

        for (Subject s : student.subjects) {
            if (!s.isAudit) {
                totalPoints += s.getCreditPoints();
                totalCredits += s.credits;
            }
            System.out.printf("%-16s | %-32s | %5.1f | %-4d | %-5s | %.1f%n",
                    s.code,
                    truncate(s.name, 32),
                    s.marks,
                    s.credits,
                    s.getGrade(),
                    s.getCreditPoints());
        }

        double sgpa = (totalCredits > 0) ? (totalPoints / totalCredits) : 0;

        System.out.println("-------------------------------------------------------------------------");
        System.out.println("Total Credits Earned (Excluding Audit): " + totalCredits);
        System.out.println("Total Credit Points Earned            : " + totalPoints);
        System.out.printf("Final SGPA                            : %.2f / 10.00%n", sgpa);
        System.out.println("=========================================================================");
    }

    static String truncate(String text, int max) {
        return (text.length() <= max) ? text : text.substring(0, max - 3) + "...";
    }
}
