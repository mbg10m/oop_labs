Question 1. Would you create a class for this program? One sentence why or why not.
Answer:
No, I wouldn't. This program is short, the basic functions used are enough for what it does. No need for classes.

Prediction 1. What happens when you run this — an error before execution, an error during execution, wrong output, or silent success? Write your answer down, then run the program.
I think an error during execution will happen.

Question 2. What actually happened, and on which line? Did anything warn you before the program ran?
Answer:
The error happens because 'enrolledStudents[2]' is undefined, and typescript tries to read an index that doesn't exists. Nothing warned me before running the program because the types and syntax are valid.

Prediction 2. After this line, what does enroll(0, "Ibrahima") do? Will there be any error? Write your answer down, then run the program and try enrolling several students into course 0.
Answer:
I don't think there will be any error, just that no new enrollment can be added.

Question 3. Registration for this course is now completely broken, yet there is no error and no crash. Suppose this line were buried in a 100,000-line codebase maintained by ten developers. In two sentences: how would you locate it?
Answer:
You could search for every place where capacities is written or updated and check where invalid values are entered, or trace backwards from where course[0] unexpectedly stops enrolling students.

Question 4. importEnrollment and transferStudent can both overfill a course. Which invariant from the lecture do they violate?
Answer:
They violate the capacity invariant which states, that a course's number of enrolled students should never exceed its capacity.

| Function           | Edited?                                         | Are you certain it needed (or did not need) the check?                                       |
| ------------------ | ----------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `addCourse`        | Yes                                             | Yes, must set registrationsOpen to true for every course                                     |
| `enroll`           | Yes                                             | Yes, enrollemnt can now happen only when registration is open                                |
| `importEnrollment` | Yes, but only if import counts as registrations | It depends on whether or not an import is considered as an enrollment or not.                |
| `transferStudent`  | Yes                                             | Yes, a transfer student shouldn't rnrolled if registration is closed.                        |
| `withdraw`         | No                                              | Yes, you can drop a course at any moment whether registion is open or not. It doesn't matter |
| `printCourse`      | No                                              | Yes, it doesn't need any check to in order to display courses                                |

Question 5. Total number of functions you edited for this one sentence of requirements: **\_\_** Keep this number; it is compared against Part 4.
Answer:
Mainly 3 different funcitons if 'importEnrollment' isn't considered.

Question 6. For transferStudent, is a transfer into a closed course allowed? You had to make a policy decision the requirement did not state. Where is that decision recorded for the next developer?
Answer:
Yes, it stops the transfer if the registration for the destionation course is closed.

Prediction 3. Can enrolling into oop ever change databases? Why or why not? Write your answer down, then run and confirm.
Answer:
No, enrolling into OOP can't change 'databases' because each new Course() creates its own separate 'enrolledStudents' array on that instance.

Question 7. Total number of methods you edited this time: **\_\_** Compare with Question 5. Same requirement, same rules — explain the difference in one sentence.
Answer:
Only 1 method edited this time. The differnce is that lists and functions have all their data separated across different places in the program, so make an update requires changing several places while a class keeps all its data in one place and is responsible for its own state. Therefore, making a change requires only a single modification in a single place.

Question 8. The line executed without complaint, and the rules in enroll are now meaningless — the object is responsible for its state, yet outside code can still bypass its behaviour. What is missing from the class? (You saw the answer's name at the end of Lecture 1; Lecture 2 develops it.)
Answer:
Encapsulation is the missing piece.
