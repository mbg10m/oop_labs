# Lab 6 — Sequence Diagrams

## Exercise 1

- **(a) Return messages:** Messages **3**, **5**, and **7** (`--` dashed return arrows).
- **(b) Operations by class:**
  - `Course`: `removeStudent(student)` (message **2**) and `getCredits()` (message **4**).
  - `UndergraduateStudent`: `removeCredits(6)` (message **6**).
- **(c) If message 3 returns `false`:** As drawn, the diagram still asks for `getCredits()` (message 4) and calls `removeCredits(6)` (message 6) even though removing the student failed. You would add an `opt` fragment with a guard like `removed is true` (or `student was enrolled`), placing messages **4**, **5**, and **6** inside it.

## Exercise 2

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    create participant E as enrollment: Enrollment
    S->>E: new Enrollment(student, course)
    participant P as printer: Printer
    S-)P: printConfirmation(enrollment)
```

- **(a)** The `enrollment` box appears lower because it is created dynamically during the scenario by the `new` message rather than existing from the start.
- **(b)** Message 2 is drawn with a solid line and an open arrowhead (`-)`) to show an asynchronous message that does not wait for a reply.

## Exercise 3

```mermaid
sequenceDiagram
    participant S as service: EnrollmentService
    participant C as course: Course
    participant L as lab: LabSession
    S->>C: hasLab()
    C-->>S: hasLab?
    opt course has a lab
        S->>L: reserveBench(student)
    end
```

## Exercise 4

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant W as waitlist: Waitlist
    User->>S: enroll(student, course)
    S->>C: hasSeatLeft()
    C-->>S: seatLeft?
    alt seat is available
        S->>C: addStudent(student)
        S-->>User: "enrolled"
    else no seat available
        S->>W: add(student)
        S-->>User: "waitlisted"
    end
```

## Exercise 5

```mermaid
sequenceDiagram
    participant T as transcript: Transcript
    participant E as enrollment: Enrollment
    loop for each enrollment
        T->>E: getGrade()
        E-->>T: grade
        T->>E: getCredits()
        E-->>T: credits
    end
```

## Exercise 6

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    participant St as student: UndergraduateStudent
    User->>S: enroll(student, course)
    S->>C: getPrerequisite()
    C-->>S: prereq
    S->>St: hasPassed(prereq)
    St-->>S: passed?
    break not passed
        S-->>User: "missing prerequisite"
    end
    S->>C: isOpen()
    C-->>S: open?
```

## Exercise 7

```mermaid
sequenceDiagram
    participant G as grades: GradeService
    participant St as student: Student
    participant A as advisor: Advisor
    par notify student and advisor
        G-)St: notify(grade)
    and
        G-)A: notify(grade)
    end
```

## Exercise 8

| Sentence from the requirements                                  | Fragment |
| --------------------------------------------------------------- | -------- |
| "For each course in the student's list, …"                      | `loop`   |
| "If the student asked for a printed timetable, also print it."  | `opt`    |
| "The student pays the fees either by card or by bank transfer." | `alt`    |
| "If registration is closed, refuse and stop."                   | `break`  |
| "Email the student and the advisor at the same time."           | `par`    |

## Exercise 9

```mermaid
sequenceDiagram
    actor Registrar
    participant S as service: WaitlistService
    participant C as course: Course
    participant W as waitlist: Waitlist
    Registrar->>S: promote(course, waitlist)
    S->>C: hasSeatLeft()
    C-->>S: seatLeft?
    alt no seat left
        S-->>Registrar: undefined
    else seat left
        S->>W: next()
        W-->>S: next
        alt next is undefined
            S-->>Registrar: undefined
        else next student found
            S->>C: addStudent(next)
            S-->>Registrar: next
        end
    end
```

## Exercise 10

```typescript
enrollAll(student: Student, courses: Course[]): number {
  let acceptedCount = 0;
  for (const course of courses) {
    if (course.isOpen()) {
      const credits = course.getCredits();
      if (student.addCredits(credits)) {
        acceptedCount++;
      }
    }
  }
  return acceptedCount;
}
```

## Exercise 11

### 1. Mistakes Table

| \#  | Line of the diagram                                                                         | What is wrong                                                                                   | Correction                                                                                                                                                           |
| --- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `C->>S: true`                                                                               | A return message should use a dashed arrow (`-->>`), not a solid arrow (`->>`).                 | Change `C->>S: true` to `C-->>S: true` (or `open?`).                                                                                                                 |
| 2   | `S->>C: seats = seats - 1`                                                                  | Assigning a field (`seats = seats - 1`) is not a method call message on `course`.               | Replace it with the `addStudent(student)` message (`S->>C: addStudent(student)`).                                                                                    |
| 3   | `create participant E as enrollment: Enrollment` / `S->>E: new Enrollment(student, course)` | Creating the `Enrollment` happens before checking whether the course is even open (`isOpen()`). | Check `isOpen()` first, and only create `E` (`create participant E as enrollment: Enrollment` and `S->>E: new Enrollment(student, course)`) when the course is open. |

### 2. Corrected Diagram

```mermaid
sequenceDiagram
    actor User
    participant S as service: EnrollmentService
    participant C as course: Course
    User->>S: enroll(student, course)
    S->>C: isOpen()
    C-->>S: open?
    alt course is open
        create participant E as enrollment: Enrollment
        S->>E: new Enrollment(student, course)
        S->>C: addStudent(student)
        S-->>User: enrollment
    else course is closed
        S-->>User: undefined
    end
```

```[cite: 5]

```
