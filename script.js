const validUsername = "aluno";
const validPassword = "fiap2025";
const books = ["Dom Casmurro", "1984", "O Pequeno Príncipe"];

function getElementById(id) {
  return document.getElementById(id);
}

function showMessage(elementId, message) {
  getElementById(elementId).textContent = message;
}

function clearMessage(elementId) {
  showMessage(elementId, "");
}

function showListScreen() {
  getElementById("login-section").classList.add("hidden");
  getElementById("list-section").classList.remove("hidden");
}

function isEmptyValue(value) {
  return value.trim() === "";
}

function renderBookList() {
  const bookListElement = getElementById("book-list");
  bookListElement.innerHTML = "";

  books.forEach(function renderItem(book, index) {
    const listItem = document.createElement("li");
    listItem.textContent = index + " - " + book;
    bookListElement.appendChild(listItem);
  });
}

function handleLoginSubmit(event) {
  event.preventDefault();
  clearMessage("login-error");

  const username = getElementById("username").value;
  const password = getElementById("password").value;

  if (isEmptyValue(username) || isEmptyValue(password)) {
    showMessage("login-error", "Preencha usuário e senha.");
    return;
  }

  if (username !== validUsername || password !== validPassword) {
    showMessage("login-error", "Credenciais inválidas.");
    return;
  }

  showListScreen();
  renderBookList();
}

function getBookInputValue() {
  return getElementById("book-input").value.trim();
}

function clearBookInput() {
  getElementById("book-input").value = "";
}

function getIndexInputValue() {
  const rawValue = getElementById("index-input").value.trim();

  if (rawValue === "") {
    return null;
  }

  return Number(rawValue);
}

function isValidIndex(index) {
  return Number.isInteger(index) && index >= 0 && index < books.length;
}

function addBookToEnd() {
  clearMessage("list-error");
  const newBook = getBookInputValue();

  if (isEmptyValue(newBook)) {
    showMessage("list-error", "O nome do livro não pode ser vazio.");
    return;
  }

  books.push(newBook);
  clearBookInput();
  renderBookList();
}

function addBookToStart() {
  clearMessage("list-error");
  const newBook = getBookInputValue();

  if (isEmptyValue(newBook)) {
    showMessage("list-error", "O nome do livro não pode ser vazio.");
    return;
  }

  books.unshift(newBook);
  clearBookInput();
  renderBookList();
}

function editBookByIndex() {
  clearMessage("list-error");
  const index = getIndexInputValue();

  if (!isValidIndex(index)) {
    showMessage("list-error", "Informe um índice válido para editar.");
    return;
  }

  const currentBook = books[index];
  const editedValue = prompt("Novo valor para o item no índice " + index + ":", currentBook);

  if (editedValue === null) {
    return;
  }

  if (isEmptyValue(editedValue)) {
    showMessage("list-error", "Edição vazia não é permitida. Item original mantido.");
    return;
  }

  books[index] = editedValue.trim();
  renderBookList();
}

function removeBookByIndex() {
  clearMessage("list-error");
  const index = getIndexInputValue();

  if (!isValidIndex(index)) {
    showMessage("list-error", "Informe um índice válido para remover.");
    return;
  }

  books.splice(index, 1);
  renderBookList();
}

function attachEventListeners() {
  getElementById("login-form").addEventListener("submit", handleLoginSubmit);
  getElementById("add-end-btn").addEventListener("click", addBookToEnd);
  getElementById("add-start-btn").addEventListener("click", addBookToStart);
  getElementById("edit-btn").addEventListener("click", editBookByIndex);
  getElementById("remove-btn").addEventListener("click", removeBookByIndex);
}

function initializeApp() {
  attachEventListeners();
  renderBookList();
}

initializeApp();
