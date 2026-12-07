class Course {
  capacity = 30;
  enrolledStudents: string[] = [];
  registrationOpen = true;

  closeRegistration(): void {
    this.registrationOpen = false;
  }

  enroll(student: string): boolean {
    if (!this.registrationOpen) {
      return false;
    }
    if (this.enrolledStudents.length >= this.capacity) {
      return false;
    }
    if (this.enrolledStudents.includes(student)) {
      return false;
    }
    this.enrolledStudents.push(student);
    return true;
  }

  withdraw(student: string): boolean {
    const index = this.enrolledStudents.indexOf(student);
    if (index === -1) {
      return false;
    }
    this.enrolledStudents.splice(index, 1);
    return true;
  }
}

const oop = new Course();
const databases = new Course();

console.log(oop.capacity, databases.capacity);

oop.enroll("Awa");
oop.enroll("Mamadou");
databases.enroll("Fatou");

console.log(oop.enrolledStudents); // [ 'Awa', 'Mamadou' ]
console.log(databases.enrolledStudents); // [ 'Fatou' ]

console.log(oop.enroll("Awa")); // false — already enrolled

oop.closeRegistration();
console.log(oop.enroll("Ousmane")); // false

console.log(oop.withdraw("Mamadou")); // true
console.log(oop.withdraw("Mamadou")); // false — already withdrawn
