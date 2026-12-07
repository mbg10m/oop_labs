// 1-Invariant: A book cannot be borrowed while already borrowed, and cannot be returned (giveBack) if it is not currently borrowed.

// 2-Responsibility: The Book object itself decides whether it can be borrowed or returned.

// 3-State: title: string (can be private or readonly) and private isBorrowed: boolean = false;.

// 4-Behaviour: borrow(): boolean returns false if already borrowed (otherwise sets isBorrowed = true and returns true); giveBack(): boolean returns false if not borrowed (otherwise sets isBorrowed = false and returns true).

// 5-Window: A read-only query like getIsBorrowed(): boolean (or isAvailable(): boolean), returning a boolean rather than exposing internal mutable state.

class Book {
  private title: string;
  private isBorrowed = false;

  constructor(title: string) {
    this.title = title;
  }

  borrow(): boolean {
    if (this.isBorrowed) {
      return false;
    }
    this.isBorrowed = true;
    return true;
  }

  giveBack(): boolean {
    if (!this.isBorrowed) {
      return false;
    }
    this.isBorrowed = false;
    return true;
  }

  isAvailable(): boolean {
    return !this.isBorrowed;
  }
}

const book = new Book("Clean Code");
console.log(book.borrow()); // true
console.log(book.borrow()); // false
console.log(book.giveBack()); // true
console.log(book.giveBack()); // false
