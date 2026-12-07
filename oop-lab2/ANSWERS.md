Prediction 1. For each attempt: will it run, and will it succeed? Write your answers down, then run the program and inspect the state with your print statements.
Answer:
I think that all three lines will run with no issue because nothing stops outside code from bypassing those rules.

Question 1. Copy the exact error message from the tooltip. It mentions TS2341 and the word private. Read the entire message; interpreting compiler diagnostics is a skill this course practises deliberately.
Answer:
Error message: 'Error: Property 'capacity' is private and only accessible within class 'Course'.'

Prediction 2. Before running: will the program execute? Will the bypass attempts succeed?
Answer:
I still think that the program will execute and that the bypass attempts will succeed.

Question 2. The program runs, and the attempts succeed — even though the editor marks those exact lines as errors. Explain why, using two facts from Lecture 2: what does node do with type annotations, and at what moment is private enforced?
Answer:
Node strips TypeScript type annotations when executing and does not run TypeScript's type checker.Private is only enforced at compile time. After checking this, delete those three bypass lines from course.ts.

Question 3. Lecture 2 argued that a class full of getters and setters is procedural code in OOP syntax — yet getEnrollmentCount() is acceptable. Why is it acceptable, while a getEnrolledStudents() returning the array would quietly re-enable bypass attempt 2? Consider what the caller can do with the returned array.
Answer:
A count is a safe read-only summary (number), whereas returning this.enrolledStudents hands out a reference to the internal array so external code could .push() or .splice() items directly and break the class's rules.

Question 4. Which invariants can this caller silently break today? Why will the situation worsen as rules are added (prerequisites, registration holds, deadlines)?
Answer:
The invariants the caller could break are bypassing course capacity limit, duplicate students, and open registration rules. If new rules like prerequisites are added later, every caller using that if check would have to be updated or risk missing a rule.

Prediction 3. Before running: what does this print?
Answer:
true, false, true, false in this order.

Question 5. Attempt one bypass on your own class — for example, setting its borrowed status directly from outside. Confirm the editor rejects it, and copy the error message.
Answer:
Error code: 'Error: Property 'isBorrowed' is private and only accessible within class 'Book'.'
