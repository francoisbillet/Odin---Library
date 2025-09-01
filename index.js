const booksLibrary = [];

function Book(title, author, pages, isRead) {
  if (!new.target) {
    throw new Error("Book must be instantiated using 'new'");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

function addBookToLibrary(title, author, pages, isRead) {
  const newBook = new Book(title, author, pages, isRead);
  booksLibrary.push(newBook);
}

addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 180, false);
addBookToLibrary("1984", "George Orwell", 328, true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, false);
addBookToLibrary("The Catcher in the Rye", "J.D. Salinger", 277, false);
addBookToLibrary("Pride and Prejudice", "Jane Austen", 279, false);
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, false);

// ------------ DOM manipulation ------------

const booksList = document.querySelector(".booksList");
booksLibrary.forEach(function (book) {
  addBookToDom(book.title, book.author, book.pages, book.isRead, book.id);
});

document.body.append(booksList);

const addBookButton = document.createElement("button");
addBookButton.type = "button";
addBookButton.textContent = "Add book";
document.body.append(addBookButton);

addBookButton.addEventListener("click", function () {
  const addBookForm = document.createElement("form");
  addBookForm.className = "addBookForm";

  addBookForm.onsubmit = function (event) {
    event.preventDefault();
    addBookToLibrary(
      titleElement.value,
      authorElement.value,
      pagesElement.value,
      isReadElement.checked
    );

    addBookToDom(
      titleElement.value,
      authorElement.value,
      pagesElement.value,
      isReadElement.checked,
      crypto.randomUUID()
    );
  };

  const titleElement = document.createElement("input");
  titleElement.type = "text";
  const authorElement = document.createElement("input");
  authorElement.type = "text";
  const pagesElement = document.createElement("input");
  pagesElement.type = "number";
  const isReadElement = document.createElement("input");
  isReadElement.type = "checkbox";
  const submitButton = document.createElement("button");
  submitButton.textContent = "Submit";
  addBookForm.append(
    titleElement,
    authorElement,
    pagesElement,
    isReadElement,
    submitButton
  );
  document.body.append(addBookForm);
});

function addBookToDom(title, author, pages, isRead, id) {
  const bookElement = document.createElement("li");
  bookElement.style.display = "flex";
  bookElement.style.gap = "10px";
  bookElement.dataset.id = id;
  bookElement.textContent = `${title} from ${author}, ${pages} pages long. I ${
    isRead ? "read it" : "didn't read it"
  }`;
  bookElement.style.border = "solid 1px black";
  bookElement.style.padding = "2px";

  const deleteBookButton = document.createElement("button");
  deleteBookButton.type = "button";
  deleteBookButton.textContent = "Delete book";
  deleteBookButton.onclick = function (e) {
    booksLibrary.filter(function (book) {
      return book.id !== e.target.parentNode.dataset.id;
    });
    removeBookFromDom(e.target.parentNode.dataset.id);
  };

  const toggleReadButton = document.createElement("button");
  toggleReadButton.type = "button";
  toggleReadButton.textContent = isRead ? "Mark as unread" : "Mark as read";
  toggleReadButton.onclick = function (e) {
    const bookToUpdate = booksLibrary.find(
      (book) => book.id === e.target.parentNode.dataset.id
    );

    bookToUpdate.toggleRead();
    document.querySelector(`[data-id='${bookToUpdate.id}']`).textContent = `${
      bookToUpdate.title
    } from ${bookToUpdate.author}, ${bookToUpdate.pages} pages long. I ${
      bookToUpdate.isRead ? "read it" : "didn't read it"
    }`;
  };

  booksList.append(bookElement);
  bookElement.append(deleteBookButton, toggleReadButton);
}

function removeBookFromDom(bookId) {
  const bookToRemove = document.querySelector(`[data-id='${bookId}']`);
  if (bookToRemove) {
    booksList.removeChild(bookToRemove);
  }
}
