let bookList = [];
const RENDER_EVENT = 'book-list';

document.addEventListener('DOMContentLoaded', () => {
  const createBookForm = document.getElementById('form-create');
  const filterBookForm = document.getElementById('form-filter');

  createBookForm.addEventListener('submit', (event) => {
    const title = event.target[0].value;
    const author = event.target[1].value;
    const year = Number(event.target[2].value);

    addNewBook({ title, author, year });
  });

  filterBookForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const id = event.target[0].value;
    const title = event.target[1].value;
    const author = event.target[2].value;
    const year = event.target[3].value === '0' ? '' : event.target[3].value;

    searchBook({ id, title, author, year });
  });
});

const addNewBook = (book) => {
  const { title, author, year } = book;

  const generatedId = () => +new Date();

  bookList.push({
    id: generatedId(),
    title,
    author,
    year,
    isComplete: false,
  });

  document.dispatchEvent(new Event(RENDER_EVENT));
  saveData();
};

const searchBook = (book) => {
  const { id, title, author, year } = book;

  const filteredBook = bookList.filter(
    (value) =>
      value.id.toString().toLowerCase().includes(id.toLowerCase()) &&
      value.title.toString().toLowerCase().includes(title.toLowerCase()) &&
      value.author.toString().toLowerCase().includes(author.toLowerCase()) &&
      value.year.toString().toLowerCase().includes(year.toLowerCase())
  );

  bookList = filteredBook;

  document.dispatchEvent(new Event(RENDER_EVENT));
};

document.addEventListener(RENDER_EVENT, () => {
  const readingList = document.getElementById('reading-list');
  readingList.innerHTML = '';

  const finishedReadingList = document.getElementById('finished-reading');
  finishedReadingList.innerHTML = '';

  const filterBookByStatus = (status) => {
    return bookList.filter((book) =>
      status ? !book.isComplete : book.isComplete
    );
  };

  const booksNotComplete = filterBookByStatus(true);
  const booksComplete = filterBookByStatus(false);

  const initial = '<span>Books is empty</span>';

  for (const book of bookList) {
    const todoElement = makeBook(book);

    if (!book.isComplete) readingList.append(todoElement);
    else finishedReadingList.append(todoElement);
  }

  if (booksNotComplete.length < 1) {
    readingList.innerHTML = initial;
  }

  if (booksComplete.length < 1) {
    finishedReadingList.innerHTML = initial;
  }
});

const makeBook = (bookObject) => {
  const { id, title, author, year, isComplete } = bookObject;

  const textId = document.createElement('p');
  const textTitle = document.createElement('h3');
  const textAuthor = document.createElement('p');
  const textYear = document.createElement('span');

  textTitle.innerHTML = title;
  textYear.innerHTML = ` (${year})`;
  textYear.classList.add('book-year');
  textTitle.append(textYear);

  textId.innerHTML = id;
  textId.classList.add('book-id');

  textAuthor.innerHTML = author;

  const bookData = document.createElement('div');
  bookData.classList.add('book-data');
  bookData.append(textTitle, textAuthor, textId);

  const bookContainer = document.createElement('div');
  bookContainer.classList.add('book-container');

  const buttonByStatus = (status) => {
    const buttonHandleStatus = document.createElement('button');
    buttonHandleStatus.classList.add('button-primary');

    if (!status) {
      buttonHandleStatus.innerHTML = 'Done';
    } else {
      buttonHandleStatus.innerHTML = 'Undo';
    }

    buttonHandleStatus.addEventListener('click', () =>
      changeStatusComplete(id)
    );

    return buttonHandleStatus;
  };

  const bookAction = document.createElement('div');
  bookAction.classList.add('book-action');

  const buttonHandleStatus = buttonByStatus(isComplete);

  const removeBookButton = document.createElement('button');
  removeBookButton.innerHTML = 'Delete';
  removeBookButton.classList.add('button-error');
  removeBookButton.addEventListener('click', () => removeBook(id));

  bookAction.append(buttonHandleStatus, removeBookButton);

  bookContainer.append(bookData, bookAction);

  return bookContainer;
};

const removeBook = (bookId) => {
  const bookTarget = findBookIndex(bookId);

  if (bookTarget !== -1) {
    bookList.splice(bookTarget, 1);
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
  }
};

function findBookIndex(bookId) {
  for (const index in bookList) {
    if (bookList[index].id === bookId) {
      return index;
    }
  }

  return -1;
}

function findBook(bookId) {
  for (const bookItem of bookList) {
    if (bookItem.id === bookId) {
      return bookItem;
    }
  }

  return null;
}

function changeStatusComplete(bookId) {
  const bookTarget = findBook(bookId);

  if (bookTarget !== null) {
    bookTarget.isComplete = !bookTarget.isComplete;
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveData();
  }
}

const STORAGE_KEY = 'BOOKSHELF_APPS';

function isStorageExist() {
  if (typeof Storage === undefined) {
    alert('Browser kamu tidak mendukung local storage');
    return false;
  }

  return true;
}

function saveData() {
  if (isStorageExist()) {
    const parsed = JSON.stringify(bookList);
    localStorage.setItem(STORAGE_KEY, parsed);
  }
}

function loadDataFromStorage() {
  const serializedData = localStorage.getItem(STORAGE_KEY);
  let data = JSON.parse(serializedData);

  if (data !== null) {
    for (const bookItem of data) {
      bookList.push(bookItem);
    }
  }

  document.dispatchEvent(new Event(RENDER_EVENT));
}

document.addEventListener('DOMContentLoaded', function () {
  if (isStorageExist()) {
    loadDataFromStorage();
  }
});
