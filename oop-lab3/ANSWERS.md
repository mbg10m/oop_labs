Question 1. How many places did you edit? How many would it be if DAUST also had exchange students and doctoral students, each in their own copied class?
Answer:
I edited two places, student.addCredits and GraduateStudent.addCredits. If DAUST also had the other two classes, the total places updated would be four.

Prediction 1. The class lost its own addCredits() and describe(). What will the first three output lines be now? Write your answer down, then run.
Answer:
The ouput will be: true, true, true because GraduateStudents inherited the method from Student but has its own 21 limit credit.

Question 2. Hover over the red underline. Copy the error message.
Answer:
Error message: "Error: 'super' must be called before accessing 'this' in the constructor of a derived class."

Prediction 2. Run the file anyway with node students.ts. Will it run, as it did with private violations in Lab 2? Write your answer down, then run.
Answer:
I think it it will execute the code but crash at run time when it reaches the line with the error.

Question 3. This time the program stops with a ReferenceError. Unlike private, this rule is enforced by JavaScript itself. Why must the base part of the object exist before this is used?
Answer:
Since the child class inherits from an upper class, that parent class must first be initialized before the child class can exist.

Question 4. Read the error on this.name. A GraduateStudent object contains a name. Why can it not use it?
Answer:
Name is a private field inside 'student' meaning it cannot be accessed by outside code.

Question 5. Copy the error message. What does the compiler suggest?
Answer:
Error message: "Error: This member cannot have an 'override' modifier because it is not declared in the base class 'Student'. Did you mean 'describe'?"

Prediction 3. There is no red underline anymore. What does fatou.describe() print? Write your answer down, then run.
Answer:
It will print Fatou without her adviser.

Question 6. Without override, the typo silently created a new, unused method. In one sentence: what does the override keyword protect you from?
Answer:
It protects you from mistakingly creating a new method instead overriding an existing parent method due to a typo.

Prediction 4. What do the first and last output lines show now? Write your answer down, then run.
Answer:
The first line will print: true, true, false; and the second one will print false, false.

Question 7. addCredits() is written only in Student. When fatou.addCredits(6) runs, which version of getCreditLimit() is called, and why?
Answer:
It is the GraduateStudent's version of getCreditLimit that runs because Fatou is a graduate student and causethe parrent method is overriden by the key word 'override'.

Question 8. How many places now contain the whole-number rule? Compare with Question 1.
Answer:
The whole nunmber rule is contained in a single place.

Prediction 5. The array is declared as Student[]. Will Fatou's line include her advisor? Write your answer down, then run.
Answer:
Yes, Fatou's line will contain her advisor because she is an instance of a graduate student.

Prediction 6. Will these lines show red underlines? What will the two counts be? Write your answers down, then run.
Answer:
No red lines will appear because course inherits the add and clear methods from studentList. The two counts that will be printed are 5, and 0.

Question 9. The course had capacity 3 and no duplicates. Which rules did these four lines break, and why did the compiler not object?
Answer:
They broke the no-duplicates rule, the course capacity limit of 3, and the enrollment invariant, and the compiler did not object because inheriting StudentList exposed all of StudentList's public methods on Course.

Question 10. Those lines are now underlined in red. Copy the error message for oop.add("Awa").
Answer:
Error message: "Error: Property 'add' does not exist on type 'Course'."

Prediction 7. Run the file with those lines still present. Will node run them, as it ran private violations in Lab 2? Write your answer down, then run.
Answer:
No it will not. It will fail at runtime because course doesn't inherit from studentList anymore.

Question 11. The program stops with TypeError: oop.add is not a function. A private field still exists in the running object; add() does not exist on a Course at all. Explain why composition protects the course even at runtime.
Answer:
Composition protects the course because students is a private field inside Course and Course only exposes enroll and getEnrollmentCount, outside callers have no reference to StudentList and cannot call add() or clear() on Course.

Prediction 8. What do the two lines print? Write your answer down, then run.
Answer:
I think the first one prints "false" and the second one "true".

Question 12. endRegistrationPeriod is correct for Course. Which class is at fault: the function, or AlwaysOpenCourse? State the rule that was broken in one sentence.
Answer:
The class at fault is AlwaysOpenCourse because it broke the promise that calling closeRegistration() closes registration so subsequent enroll() calls return false.

Question 13. Why does LabCourse.enroll() call super.enroll() instead of adding the student to the list itself? Give two reasons.
Answer:
Calling super.enroll(student) reuses Course's duplicate, capacity, and open-registration checks without duplicating that logic, and ensures enrolledStudents is updated consistently through one place.

Question 14. LabCourse refuses students that Course would accept. Why is that not a broken promise, while AlwaysOpenCourse is? (Hint: what did enroll() already promise its callers?)
Answer:
'enroll' already promises callers that it may return false when a student cannot be enrolled, while 'closeRegistration' promises that registration becomes closed after the call.

| Design                            | Is-a? | Substitutable? | Stable? | Verdict  |
| --------------------------------- | ----- | -------------- | ------- | -------- |
| `GraduateStudent extends Student` | Yes   | Yes            | Yes     | Good fit |
| `Course extends StudentList`      | No    | No             | No      | Bad fit  |
| `AlwaysOpenCourse extends Course` | No    | No             | No      | Bad fit  |
| `LabCourse extends Course`        | Yes   | Yes            | Yes     | Good fit |

Question 15. Mamadou is a student who becomes a teaching assistant for one year. Would TeachingAssistant extends Student pass all three tests? Which one fails, and what would you use instead?
Answer:
No, it wouldn't pass all three tests. It would fail substitutionalbe and stable. Composition would be better than inheritance.
