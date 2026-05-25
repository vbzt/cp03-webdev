// Declaração de variáveis globais
let books = ["1984", "Dom Quixote", "O Senhor dos Anéis"];

// ==========================================
// FUNÇÕES DE UI E MENSAGENS DE ERRO
// ==========================================
function showLoginError(message) {
    document.getElementById('login-error').innerText = message;
}

function showAppError(message) {
    document.getElementById('app-error').innerText = message;
}

function clearErrors() {
    showLoginError("");
    showAppError("");
}

// ==========================================
// FUNÇÕES DE AUTENTICAÇÃO
// ==========================================
function handleLogin() {
    const userElement = document.getElementById('username');
    const passElement = document.getElementById('password');
    const user = userElement.value.trim();
    const pass = passElement.value.trim();

    if (user === "" || pass === "") {
        showLoginError("Por favor, preencha todos os campos.");
        return;
    }

    if (user === "aluno" && pass === "fiap2025") {
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('app-screen').classList.remove('hidden');
        clearErrors();
        userElement.value = "";
        passElement.value = "";
        renderBooks();
    } else {
        showLoginError("Credenciais inválidas. Tente novamente.");
    }
}

function handleLogout() {
    document.getElementById('app-screen').classList.add('hidden');
    document.getElementById('login-screen').classList.remove('hidden');
    clearErrors();
}

// ==========================================
// FUNÇÕES DE CRUD
// ==========================================
function renderBooks() {
    const listElement = document.getElementById('book-list');
    listElement.innerHTML = ""; // Limpa a lista para re-renderizar

    for (let i = 0; i < books.length; i++) {
        const li = document.createElement('li');
        
        const spanText = document.createElement('span');
        spanText.innerText = books[i];

        const divActions = document.createElement('div');
        divActions.className = 'action-buttons';

        const btnEdit = document.createElement('button');
        btnEdit.innerText = "Editar";
        btnEdit.className = "action-btn btn-edit";
        btnEdit.onclick = function() { editBook(i); };

        const btnRemove = document.createElement('button');
        btnRemove.innerText = "Remover";
        btnRemove.className = "action-btn btn-remove";
        btnRemove.onclick = function() { removeBook(i); };

        divActions.appendChild(btnEdit);
        divActions.appendChild(btnRemove);

        li.appendChild(spanText);
        li.appendChild(divActions);

        listElement.appendChild(li);
    }
}

function addBookStart() {
    const inputElement = document.getElementById('book-name');
    const newBook = inputElement.value.trim();

    if (newBook === "") {
        showAppError("O nome do livro não pode ser enviado vazio.");
        return;
    }

    books.unshift(newBook);
    inputElement.value = "";
    clearErrors();
    renderBooks();
}

function addBookEnd() {
    const inputElement = document.getElementById('book-name');
    const newBook = inputElement.value.trim();

    if (newBook === "") {
        showAppError("O nome do livro não pode ser enviado vazio.");
        return;
    }

    books.push(newBook);
    inputElement.value = "";
    clearErrors();
    renderBooks();
}

function editBook(index) {
    const currentName = books[index];
    const newName = prompt("Edite o nome do livro:", currentName);

    // Se newName for null (cancelou) ou vazio após trim, o valor original permanece
    if (newName !== null && newName.trim() !== "") {
        books[index] = newName.trim();
        clearErrors();
        renderBooks();
    }
}

function removeBook(index) {
    // Remove exatamente 1 item a partir do índice fornecido, evitando remover duplicatas por valor
    books.splice(index, 1);
    clearErrors();
    renderBooks();
}

// ==========================================
// INICIALIZAÇÃO
// ==========================================
function init() {
    clearErrors();
}

// Única chamada solta fora de funções para inicializar o estado da página
init();