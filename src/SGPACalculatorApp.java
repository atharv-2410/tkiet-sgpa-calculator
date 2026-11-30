import java.util.ArrayList;
import java.util.Scanner;

class Subject {
    String name;
    int credits;
    double marks;

    public Subject(String name, int credits, double marks) {
        this.name = name;
        this.credits = credits;
        this.marks = marks;
    }

    public int getGradePoint() {
        if (marks >= 90) return 10;
        if (marks >= 80) return 9;
        if (marks >= 70) return 8;
        if (marks >= 60) return 7;
        if (marks >= 50) return 6;
        if (marks >= 40) return 5;
        return 0;
    }

    public String getGrade() {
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
        return getGradePoint() * credits;
    }
}

class TheorySubject extends Subject {
    double ise;
    double ese;

    public TheorySubject(String name, int credits, double ise, double ese) {
        super(name, credits, ise + ese);
        this.ise = ise;
        this.ese = ese;
    }
}

class LabSubject extends Subject {
    public LabSubject(String name, int credits, double practical) {
        super(name, credits, practical);
    }
}

class Student {
    String name;
    String prn;
    ArrayList<Subject> subjects = new ArrayList<>();

    public Student(String name, String prn) {
        this.name = name;
        this.prn = prn;
    }

    public void addSubject(Subject s) {
        subjects.add(s);
    }
}

public class SGPACalculatorApp {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter Student Name: ");
        String name = sc.nextLine().trim();
        if (name.isEmpty()) name = "Pranav Bhagat";

        System.out.print("Enter PRN: ");
        String prn = sc.nextLine().trim();
        if (prn.isEmpty()) prn = "202201040001";

        Student student = new Student(name, prn);

        System.out.print("Enter 1 for manual input, or press Enter for default demo marks: ");
        String mode = sc.nextLine().trim();

        if (mode.equals("1")) {
            student.addSubject(new TheorySubject("Design and Analysis of Algorithms", 2, read(sc, "DAA - ISE (0-40): "), read(sc, "DAA - ESE (0-60): ")));
            student.addSubject(new TheorySubject("Compiler Design", 2, read(sc, "CD - ISE (0-40): "), read(sc, "CD - ESE (0-60): ")));
            student.addSubject(new TheorySubject("Fundamentals of Management", 2, read(sc, "FOM - ISE (0-40): "), read(sc, "FOM - ESE (0-60): ")));
            student.addSubject(new TheorySubject("Program Elective-I", 2, read(sc, "PE-1 - ISE (0-40): "), read(sc, "PE-1 - ESE (0-60): ")));
            student.addSubject(new TheorySubject("MDM-3", 4, read(sc, "MDM-3 - ISE (0-40): "), read(sc, "MDM-3 - ESE (0-60): ")));
            student.addSubject(new TheorySubject("Open Elective (OE-2)", 3, read(sc, "OE-2 - ISE (0-40): "), read(sc, "OE-2 - ESE (0-60): ")));

            student.addSubject(new LabSubject("DAA Lab", 1, read(sc, "DAA Lab (0-100): ")));
            student.addSubject(new LabSubject("Compiler Design Lab", 1, read(sc, "CD Lab (0-100): ")));
            student.addSubject(new LabSubject("Java Programming Lab", 3, read(sc, "Java Lab (0-100): ")));
            student.addSubject(new LabSubject("Program Elective Lab", 1, read(sc, "PE Lab (0-100): ")));
        } else {
            student.addSubject(new TheorySubject("Design and Analysis of Algorithms", 2, 34, 48));
            student.addSubject(new TheorySubject("Compiler Design", 2, 36, 52));
            student.addSubject(new TheorySubject("Fundamentals of Management", 2, 32, 45));
            student.addSubject(new TheorySubject("Program Elective-I", 2, 35, 50));
            student.addSubject(new TheorySubject("MDM-3", 4, 38, 55));
            student.addSubject(new TheorySubject("Open Elective (OE-2)", 3, 33, 49));

            student.addSubject(new LabSubject("DAA Lab", 1, 88));
            student.addSubject(new LabSubject("Compiler Design Lab", 1, 91));
            student.addSubject(new LabSubject("Java Programming Lab", 3, 95));
            student.addSubject(new LabSubject("Program Elective Lab", 1, 85));
        }

        printResult(student);
        sc.close();
    }

    static double read(Scanner sc, String msg) {
        System.out.print(msg);
        return Double.parseDouble(sc.nextLine().trim());
    }

    static void printResult(Student student) {
        double totalPoints = 0;
        int totalCredits = 0;

        System.out.println("\n--------------------------------------------------------------");
        System.out.println("TKIET WARANANAGAR - SGPA RESULT SHEET");
        System.out.println("Student: " + student.name + " | PRN: " + student.prn);
        System.out.println("--------------------------------------------------------------");
        System.out.printf("%-34s | %-5s | %-4s | %-5s | %s%n", "Subject", "Marks", "Cred", "Grade", "Points");
        System.out.println("--------------------------------------------------------------");

        for (Subject s : student.subjects) {
            totalPoints += s.getCreditPoints();
            totalCredits += s.credits;
            System.out.printf("%-34s | %5.1f | %-4d | %-5s | %.1f%n", s.name, s.marks, s.credits, s.getGrade(), s.getCreditPoints());
        }

        double sgpa = totalPoints / totalCredits;

        System.out.println("--------------------------------------------------------------");
        System.out.println("Total Credits      : " + totalCredits);
        System.out.println("Total Credit Points: " + totalPoints);
        System.out.printf("Final SGPA         : %.2f / 10.00%n", sgpa);
        System.out.println("--------------------------------------------------------------");
    }
}
