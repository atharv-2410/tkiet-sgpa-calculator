import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

/**
 * ============================================================================
 * PROJECT: TKIET Student SGPA Calculator
 * INSTITUTION: Tatyasaheb Kore Institute of Engineering & Technology (TKIET)
 * DEPARTMENT: Computer Science & Business Systems (CSBS)
 * SEMESTER: Semester V | Academic Year: 2026-27
 * 
 * OBJECT-ORIENTED PROGRAMMING (OOP) CONCEPTS DEMONSTRATED:
 * 1. ENCAPSULATION: Private member fields with validated public getters/setters.
 * 2. INHERITANCE: Abstract base class 'Subject' extended by 'TheorySubject' and 'LabSubject'.
 * 3. POLYMORPHISM: Dynamic method overriding of 'getTotalMarks()' and 'getSubjectType()'.
 * 4. ABSTRACTION: Hiding mark calculation complexity behind clean interfaces.
 * ============================================================================
 */

// ============================================================================
// 1. BASE CLASS: Subject (Abstraction & Encapsulation)
// ============================================================================
abstract class Subject {
    private String subjectName;
    private int credits;

    public Subject(String subjectName, int credits) {
        this.subjectName = subjectName;
        this.credits = credits;
    }

    public String getSubjectName() {
        return subjectName;
    }

    public void setSubjectName(String subjectName) {
        this.subjectName = subjectName;
    }

    public int getCredits() {
        return credits;
    }

    // Abstract method: Every subclass must define how its total marks are computed (Polymorphism)
    public abstract double getTotalMarks();

    // Abstract method: Distinguishes Theory vs Practical Lab
    public abstract String getSubjectType();

    /**
     * Converts total marks (out of 100) to Grade Point according to TKIET autonomous grading rules:
     * 90-100 -> 10 (O)
     * 80-89  -> 9  (A+)
     * 70-79  -> 8  (A)
     * 60-69  -> 7  (B+)
     * 50-59  -> 6  (B)
     * 40-49  -> 5  (C)
     * Below 40 -> 0 (F - Fail)
     */
    public int getGradePoint() {
        double marks = getTotalMarks();
        if (marks >= 90) return 10;
        if (marks >= 80) return 9;
        if (marks >= 70) return 8;
        if (marks >= 60) return 7;
        if (marks >= 50) return 6;
        if (marks >= 40) return 5;
        return 0; // Fail
    }

    public String getLetterGrade() {
        int gp = getGradePoint();
        return switch (gp) {
            case 10 -> "O  (Outstanding)";
            case 9  -> "A+ (Excellent)";
            case 8  -> "A  (Very Good)";
            case 7  -> "B+ (Good)";
            case 6  -> "B  (Above Average)";
            case 5  -> "C  (Pass)";
            default -> "F  (Fail)";
        };
    }

    /**
     * Credit Points = Grade Point * Course Credits
     */
    public double getCreditPoints() {
        return getGradePoint() * credits;
    }
}

// ============================================================================
// 2. SUBCLASS: TheorySubject (Inheritance & Polymorphism)
// Evaluated based on In-Semester Evaluation (ISE/40) + End-Semester Evaluation (ESE/60)
// ============================================================================
class TheorySubject extends Subject {
    private double iseMarks; // Max: 40
    private double eseMarks; // Max: 60

    public TheorySubject(String subjectName, int credits, double iseMarks, double eseMarks) {
        super(subjectName, credits);
        setIseMarks(iseMarks);
        setEseMarks(eseMarks);
    }

    public double getIseMarks() {
        return iseMarks;
    }

    public void setIseMarks(double iseMarks) {
        if (iseMarks < 0 || iseMarks > 40) {
            throw new IllegalArgumentException("ISE marks must be between 0 and 40.");
        }
        this.iseMarks = iseMarks;
    }

    public double getEseMarks() {
        return eseMarks;
    }

    public void setEseMarks(double eseMarks) {
        if (eseMarks < 0 || eseMarks > 60) {
            throw new IllegalArgumentException("ESE marks must be between 0 and 60.");
        }
        this.eseMarks = eseMarks;
    }

    @Override
    public double getTotalMarks() {
        return iseMarks + eseMarks;
    }

    @Override
    public String getSubjectType() {
        return "Theory (ISE+ESE)";
    }
}

// ============================================================================
// 3. SUBCLASS: LabSubject (Inheritance & Polymorphism)
// Evaluated based on practical exam / continuous lab assessment out of 100
// ============================================================================
class LabSubject extends Subject {
    private double practicalMarks; // Max: 100

    public LabSubject(String subjectName, int credits, double practicalMarks) {
        super(subjectName, credits);
        setPracticalMarks(practicalMarks);
    }

    public double getPracticalMarks() {
        return practicalMarks;
    }

    public void setPracticalMarks(double practicalMarks) {
        if (practicalMarks < 0 || practicalMarks > 100) {
            throw new IllegalArgumentException("Practical marks must be between 0 and 100.");
        }
        this.practicalMarks = practicalMarks;
    }

    @Override
    public double getTotalMarks() {
        return practicalMarks;
    }

    @Override
    public String getSubjectType() {
        return "Practical/Lab";
    }
}

// ============================================================================
// 4. MODEL CLASS: Student
// Encapsulates student data and the list of enrolled subjects
// ============================================================================
class Student {
    private String name;
    private String prn;
    private String department;
    private String semester;
    private List<Subject> subjects;

    public Student(String name, String prn, String department, String semester) {
        this.name = name;
        this.prn = prn;
        this.department = department;
        this.semester = semester;
        this.subjects = new ArrayList<>();
    }

    public void addSubject(Subject subject) {
        this.subjects.add(subject);
    }

    public List<Subject> getSubjects() {
        return subjects;
    }

    public String getName() {
        return name;
    }

    public String getPrn() {
        return prn;
    }

    public String getDepartment() {
        return department;
    }

    public String getSemester() {
        return semester;
    }
}

// ============================================================================
// 5. SERVICE CLASS: SGPACalculator
// Handles business logic for calculating SGPA and formatting report cards
// ============================================================================
class SGPACalculator {

    /**
     * Calculates the Semester Grade Point Average (SGPA):
     * SGPA = Sum of (Subject Credits * Grade Point) / Total Semester Credits
     */
    public static double calculateSGPA(Student student) {
        double totalCreditPoints = 0.0;
        int totalCredits = 0;

        for (Subject subject : student.getSubjects()) {
            totalCreditPoints += subject.getCreditPoints();
            totalCredits += subject.getCredits();
        }

        if (totalCredits == 0) return 0.0;
        return totalCreditPoints / totalCredits;
    }

    public static int getTotalCredits(Student student) {
        int total = 0;
        for (Subject subject : student.getSubjects()) {
            total += subject.getCredits();
        }
        return total;
    }

    public static double getTotalCreditPoints(Student student) {
        double total = 0.0;
        for (Subject subject : student.getSubjects()) {
            total += subject.getCreditPoints();
        }
        return total;
    }

    /**
     * Generates a beautifully formatted terminal Grade Card
     */
    public static void printGradeCard(Student student) {
        double sgpa = calculateSGPA(student);
        double totalPoints = getTotalCreditPoints(student);
        int totalCredits = getTotalCredits(student);

        System.out.println("\n" + "=".repeat(88));
        System.out.println("   SWVSM'S TATYASAHEB KORE INSTITUTE OF ENGINEERING & TECHNOLOGY (TKIET), WARANANAGAR");
        System.out.println("                     SEMESTER GRADE REPORT (SGPA MARKSHEET)");
        System.out.println("=".repeat(88));
        System.out.printf(" Student Name : %-35s PRN Number : %s%n", student.getName(), student.getPrn());
        System.out.printf(" Department   : %-35s Semester   : %s%n", student.getDepartment(), student.getSemester());
        System.out.println("-".repeat(88));
        System.out.printf("%-4s | %-32s | %-6s | %-7s | %-4s | %-14s | %-6s%n",
                "Sr", "Subject Name", "Type", "Marks", "Cred", "Grade", "Points");
        System.out.println("-".repeat(88));

        int sr = 1;
        for (Subject s : student.getSubjects()) {
            String typeCode = (s instanceof TheorySubject) ? "Theory" : "Lab";
            System.out.printf("%-4d | %-32s | %-6s | %5.1f/100| %-4d | %-14s | %5.1f%n",
                    sr++,
                    truncate(s.getSubjectName(), 32),
                    typeCode,
                    s.getTotalMarks(),
                    s.getCredits(),
                    s.getLetterGrade(),
                    s.getCreditPoints());
        }

        System.out.println("-".repeat(88));
        System.out.printf(" TOTAL CREDITS: %-15d TOTAL CREDIT POINTS EARNED: %.2f%n", totalCredits, totalPoints);
        System.out.println("=".repeat(88));
        System.out.printf(" FINAL SEMESTER GRADE POINT AVERAGE (SGPA): %.2f / 10.00%n", sgpa);
        
        String resultStatus = (sgpa >= 7.75) ? "DISTINCTION" : (sgpa >= 6.75) ? "FIRST CLASS" : (sgpa >= 5.0) ? "PASS CLASS" : "FAIL";
        System.out.printf(" RESULT CLASSIFICATION                      : %s%n", resultStatus);
        System.out.println("=".repeat(88) + "\n");
    }

    private static String truncate(String text, int max) {
        if (text == null) return "";
        return (text.length() <= max) ? text : text.substring(0, max - 3) + "...";
    }
}

// ============================================================================
// 6. MAIN CONTROLLER CLASS: SGPACalculatorApp
// Entry point for execution and evaluator demonstration
// ============================================================================
public class SGPACalculatorApp {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("******************************************************************");
        System.out.println("*      TKIET WARANANAGAR - CSBS SEMESTER V SGPA CALCULATOR       *");
        System.out.println("*                 Java OOP Academic Project                      *");
        System.out.println("******************************************************************");
        System.out.println("1. Run with Demo/Sample Data (Quick Evaluator Demonstration)");
        System.out.println("2. Enter Custom Student Marks Interactively");
        System.out.print("Select an option (1 or 2, default is 1): ");

        String choice = scanner.nextLine().trim();

        if (choice.equals("2")) {
            runInteractiveMode(scanner);
        } else {
            runDemoMode();
        }

        scanner.close();
    }

    /**
     * Demonstrates the system with realistic sample marks for immediate verification.
     */
    public static void runDemoMode() {
        System.out.println("\n>>> Running in Demo Mode (Preloaded Curriculum & Sample Marks)...");

        Student student = new Student(
            "Pranav Bhagat",
            "202201040001",
            "Computer Science & Business Systems",
            "Semester V"
        );

        // --- 6 Theory Subjects (ISE /40 + ESE /60) ---
        student.addSubject(new TheorySubject("Design & Analysis of Algorithms", 2, 34, 48)); // 82 -> A+ (9)
        student.addSubject(new TheorySubject("Compiler Design", 2, 36, 52));                 // 88 -> A+ (9)
        student.addSubject(new TheorySubject("Fundamentals of Management", 2, 32, 45));     // 77 -> A (8)
        student.addSubject(new TheorySubject("Program Elective-I (Cloud Comp)", 2, 35, 50)); // 85 -> A+ (9)
        student.addSubject(new TheorySubject("MDM-3 (Full Stack Development)", 4, 38, 55)); // 93 -> O (10)
        student.addSubject(new TheorySubject("Open Elective (Cyber Security)", 3, 33, 49)); // 82 -> A+ (9)

        // --- 4 Practical/Lab Subjects (Marks /100) ---
        student.addSubject(new LabSubject("DAA Lab", 1, 88));                                // 88 -> A+ (9)
        student.addSubject(new LabSubject("Compiler Design Lab", 1, 91));                    // 91 -> O (10)
        student.addSubject(new LabSubject("Java Programming Lab", 3, 95));                   // 95 -> O (10)
        student.addSubject(new LabSubject("Program Elective Lab", 1, 85));                   // 85 -> A+ (9)

        // Print final result
        SGPACalculator.printGradeCard(student);
    }

    /**
     * Allows interactive console input for student details and marks.
     */
    public static void runInteractiveMode(Scanner scanner) {
        System.out.print("\nEnter Student Full Name: ");
        String name = scanner.nextLine().trim();
        if (name.isEmpty()) name = "Student";

        System.out.print("Enter Student PRN: ");
        String prn = scanner.nextLine().trim();
        if (prn.isEmpty()) prn = "TKIET-CSBS-001";

        Student student = new Student(name, prn, "Computer Science & Business Systems", "Semester V");

        System.out.println("\n--- Step 1: Enter Theory Subjects (ISE out of 40, ESE out of 60) ---");

        String[][] theoryData = {
            {"Design and Analysis of Algorithms", "2"},
            {"Compiler Design", "2"},
            {"Fundamentals of Management", "2"},
            {"Program Elective-I", "2"},
            {"MDM-3 Course", "4"},
            {"Open Elective (OE-2)", "3"}
        };

        for (int i = 0; i < theoryData.length; i++) {
            String courseName = theoryData[i][0];
            int credits = Integer.parseInt(theoryData[i][1]);

            if (i == 4 || i == 5) {
                System.out.printf("Enter your elective course name for %s: ", courseName);
                String custom = scanner.nextLine().trim();
                if (!custom.isEmpty()) courseName = custom;
            }

            double ise = readDouble(scanner, courseName + " - ISE Marks (0 - 40): ", 0, 40);
            double ese = readDouble(scanner, courseName + " - ESE Marks (0 - 60): ", 0, 60);

            student.addSubject(new TheorySubject(courseName, credits, ise, ese));
        }

        System.out.println("\n--- Step 2: Enter Practical/Lab Subjects (Marks out of 100) ---");
        String[][] labData = {
            {"DAA Lab", "1"},
            {"Compiler Design Lab", "1"},
            {"Java Programming Lab", "3"},
            {"Program Elective Lab", "1"}
        };

        for (String[] lab : labData) {
            String labName = lab[0];
            int credits = Integer.parseInt(lab[1]);

            double practical = readDouble(scanner, labName + " - Practical Marks (0 - 100): ", 0, 100);
            student.addSubject(new LabSubject(labName, credits, practical));
        }

        SGPACalculator.printGradeCard(student);
    }

    private static double readDouble(Scanner scanner, String prompt, double min, double max) {
        while (true) {
            System.out.print(prompt);
            try {
                double val = Double.parseDouble(scanner.nextLine().trim());
                if (val >= min && val <= max) {
                    return val;
                }
                System.out.printf("  [!] Please enter a value between %.0f and %.0f.%n", min, max);
            } catch (NumberFormatException e) {
                System.out.println("  [!] Invalid number format. Try again.");
            }
        }
    }
}
