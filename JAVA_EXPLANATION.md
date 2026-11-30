# TKIET SGPA Calculator - Java Code Explanation Guide

This guide is prepared to help you easily explain the Java codebase to your project evaluator / external examiner.

---

## 1. Quick Project Overview
- **Project Name**: TKIET Student SGPA Calculator
- **Target Curriculum**: Third Year, Semester V — Department of Computer Science & Business Systems (CSBS)
- **Institution**: Tatyasaheb Kore Institute of Engineering & Technology (TKIET), Warananagar (Autonomous)
- **Primary Language**: Java (JDK 17+)
- **Total Credits**: 21 (6 Theory Courses = 15 Credits, 4 Lab Courses = 6 Credits)

---

## 2. Object-Oriented Programming (OOP) Architecture

When the evaluator asks: *"What OOP concepts did you use?"*, explain these 4 pillars:

### A. Encapsulation (Data Hiding & Validation)
- All fields (e.g., `subjectName`, `credits`, `iseMarks`, `eseMarks`, `practicalMarks`) are marked `private`.
- Access is strictly controlled via public `getters` and `setters`.
- **Validation logic**: `setIseMarks()` verifies $0 \le marks \le 40$, `setEseMarks()` verifies $0 \le marks \le 60$, and `setPracticalMarks()` verifies $0 \le marks \le 100$. Any invalid input throws an `IllegalArgumentException`.

### B. Inheritance (Code Reusability)
- `Subject` is an `abstract class` representing common course attributes (`subjectName`, `credits`, grading logic).
- `TheorySubject extends Subject`: Inherits common behavior and adds ISE (40) and ESE (60) specific fields.
- `LabSubject extends Subject`: Inherits common behavior and adds practical marks (100) specific field.

### C. Polymorphism (Dynamic Method Dispatch)
- The base class `Subject` declares the abstract method:
  ```java
  public abstract double getTotalMarks();
  ```
- **Runtime Polymorphism**: `TheorySubject` overrides it to return `iseMarks + eseMarks`, while `LabSubject` overrides it to return `practicalMarks`.
- When calculating SGPA, the calculator iterates through `List<Subject>` and dynamically calls the correct `getTotalMarks()` without needing to check `if-else` for subject types.

### D. Abstraction (Hiding Internal Logic)
- External callers only care about `student.addSubject()` and `SGPACalculator.calculateSGPA(student)`.
- Internal grade point conversions ($90+ \to 10$, $80+ \to 9$, etc.) and weighted credit multiplications are encapsulated inside the domain classes.

---

## 3. Mathematical Formula & Business Logic

### Grade Point Scale (TKIET Autonomous Rules)
| Marks Range | Letter Grade | Grade Point (GP) |
| :--- | :--- | :--- |
| **90 - 100** | O (Outstanding) | 10 |
| **80 - 89** | A+ (Excellent) | 9 |
| **70 - 79** | A (Very Good) | 8 |
| **60 - 69** | B+ (Good) | 7 |
| **50 - 59** | B (Above Average) | 6 |
| **40 - 49** | C (Pass) | 5 |
| **< 40** | F (Fail) | 0 |

### SGPA Formula
$$\text{Credit Points} = \text{Course Credits} \times \text{Grade Point (GP)}$$

$$\text{SGPA} = \frac{\sum (\text{Course Credits} \times \text{Grade Point})}{\sum \text{Course Credits}} = \frac{\text{Total Credit Points Earned}}{\text{Total Semester Credits (21)}}$$

---

## 4. Class Summary Table

| Class Name | File | Role / Responsibility |
| :--- | :--- | :--- |
| `Subject` | `src/SGPACalculatorApp.java` | Abstract base class containing common fields, `getGradePoint()`, and `getCreditPoints()`. |
| `TheorySubject` | `src/SGPACalculatorApp.java` | Subclass handling ISE (out of 40) + ESE (out of 60). |
| `LabSubject` | `src/SGPACalculatorApp.java` | Subclass handling Practical continuous assessment (out of 100). |
| `Student` | `src/SGPACalculatorApp.java` | Entity class storing student info (Name, PRN, Dept, Sem) and enrolled subjects list. |
| `SGPACalculator` | `src/SGPACalculatorApp.java` | Utility/Service class executing the SGPA formula and generating the formatted ASCII Grade Card. |
| `SGPACalculatorApp` | `src/SGPACalculatorApp.java` | Main application controller providing both Demo mode and interactive manual marks entry. |

---

## 5. How to Run for the Evaluator

### Compile:
```bash
javac src/SGPACalculatorApp.java
```

### Run:
```bash
java -cp src SGPACalculatorApp
```

- Choose **Option 1** for instant demonstration with sample marks (takes 2 seconds).
- Choose **Option 2** if the evaluator asks to input custom marks live.
