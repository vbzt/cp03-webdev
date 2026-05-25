// ─── State ──────────────────────────────────────────────────────────────────
const VALID_USER = "aluno";
const VALID_PASS = "fiap2025";

const livros = [
  "O Senhor dos Anéis — J.R.R. Tolkien",
  "1984 — George Orwell",
  "Dom Quixote — Miguel de Cervantes"
];

// ─── DOM References ──────────────────────────────────────────────────────────
const screenLogin = document.getElementById("screen-login");
const screenList  = document.getElementById("screen-list");

const inputUser  = document.getElementById("input-user");
const inputPass  = document.getElementById("input-pass");
const loginError = document.getElementById("login-error");
const btnLogin   = document.getElementById("btn-login");
const btnToggle  = document.getElementById("btn-toggle-pass");
const iconEye    = document.getElementById("icon-eye");
const iconEyeOff = document.getElementById("icon-eye-off");

const inputNewBook = document.getElementById("input-new-book");
const btnAddEnd    = document.getElementById("btn-add-end");
const btnAddStart  = document.getElementById("btn-add-start");
const listError    = document.getElementById("list-error");
const bookList     = document.getElementById("book-list");
const listCount    = document.getElementById("list-count");
const btnLogout    = document.getElementById("btn-logout");

// ─── Helpers ─────────────────────────────────────────────────────────────────
function showError(el, msg) {
  el.textContent = msg;
}

function clearError(el) {
  el.textContent = "";
}

function setErrorState(input, active) {
  if (active) {
    input.classList.add("error-state");
  } else {
    input.classList.remove("error-state");
  }
}

// ─── Auth ─────────────────────────────────────────────────────────────────────
function handleLogin() {
  const user = inputUser.value.trim();
  const pass = inputPass.value;

  clearError(loginError);
  setErrorState(inputUser, false);
  setErrorState(inputPass, false);

  if (user === "" && pass === "") {
    showError(loginError, "Preencha o usuário e a senha.");
    setErrorState(inputUser, true);
    setErrorState(inputPass, true);
    return;
  }
  if (user === "") {
    showError(loginError, "O campo de usuário não pode estar vazio.");
    setErrorState(inputUser, true);
    return;
  }
  if (pass === "") {
    showError(loginError, "O campo de senha não pode estar vazio.");
    setErrorState(inputPass, true);
    return;
  }
  if (user !== VALID_USER || pass !== VALID_PASS) {
    showError(loginError, "Usuário ou senha incorretos.");
    setErrorState(inputUser, true);
    setErrorState(inputPass, true);
    return;
  }

  enterApp();
}

function enterApp() {
  screenLogin.style.display = "none";
  screenList.style.display  = "block";
  inputUser.value = "";
  inputPass.value = "";
  clearError(loginError);
  renderList();
}

function handleLogout() {
  screenList.style.display  = "none";
  screenLogin.style.display = "flex";
}

function togglePasswordVisibility() {
  const isHidden = inputPass.type === "password";
  inputPass.type = isHidden ? "text" : "password";
  iconEye.style.display    = isHidden ? "none"   : "";
  iconEyeOff.style.display = isHidden ? ""       : "none";
}

// ─── List Operations ──────────────────────────────────────────────────────────
function addBookEnd() {
  const title = inputNewBook.value.trim();
  clearError(listError);

  if (title === "") {
    showError(listError, "O título do livro não pode estar vazio.");
    inputNewBook.focus();
    return;
  }

  livros.push(title);
  inputNewBook.value = "";
  renderList();
}

function addBookStart() {
  const title = inputNewBook.value.trim();
  clearError(listError);

  if (title === "") {
    showError(listError, "O título do livro não pode estar vazio.");
    inputNewBook.focus();
    return;
  }

  livros.unshift(title);
  inputNewBook.value = "";
  renderList();
}

function removeBook(index) {
  livros.splice(index, 1);
  renderList();
}

function startEdit(index) {
  renderList(index);
}

function confirmEdit(index, newValue) {
  const trimmed = newValue.trim();

  if (trimmed === "") {
    // Mantém original, cancela edição
    renderList();
    return;
  }

  livros[index] = trimmed;
  renderList();
}

function cancelEdit() {
  renderList();
}

// ─── Render ───────────────────────────────────────────────────────────────────
function renderList(editingIndex) {
  bookList.innerHTML = "";
  clearError(listError);

  const total = livros.length;
  listCount.textContent = total === 1 ? "1 livro" : `${total} livros`;

  if (total === 0) {
    bookList.innerHTML = `
      <li class="list-empty">
        <div class="empty-icon">📚</div>
        <p>Nenhum livro cadastrado.</p>
      </li>`;
    return;
  }

  livros.forEach(function(titulo, i) {
    const li = document.createElement("li");
    li.className = "book-item";

    if (i === editingIndex) {
      li.classList.add("editing");
      li.innerHTML = `
        <span class="book-index">${String(i).padStart(2, "0")}</span>
        <input
          type="text"
          class="edit-input"
          id="edit-input-${i}"
          value="${escapeHtml(titulo)}"
          aria-label="Editar livro ${i}"
        />
        <div class="edit-actions">
          <button class="btn-save" id="btn-save-${i}">Salvar</button>
          <button class="btn-cancel" id="btn-cancel-${i}">✕</button>
        </div>`;

      bookList.appendChild(li);

      const editInput  = document.getElementById(`edit-input-${i}`);
      const btnSave    = document.getElementById(`btn-save-${i}`);
      const btnCancelEl = document.getElementById(`btn-cancel-${i}`);

      editInput.focus();
      editInput.setSelectionRange(editInput.value.length, editInput.value.length);

      btnSave.addEventListener("click", function() {
        confirmEdit(i, editInput.value);
      });
      btnCancelEl.addEventListener("click", function() {
        cancelEdit();
      });
      editInput.addEventListener("keydown", function(e) {
        if (e.key === "Enter")  confirmEdit(i, editInput.value);
        if (e.key === "Escape") cancelEdit();
      });

    } else {
      li.innerHTML = `
        <span class="book-index">${String(i).padStart(2, "0")}</span>
        <span class="book-title">${escapeHtml(titulo)}</span>
        <div class="book-actions">
          <button class="btn-icon btn-edit" id="btn-edit-${i}" title="Editar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            Editar
          </button>
          <button class="btn-icon btn-remove" id="btn-remove-${i}" title="Remover">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
            Remover
          </button>
        </div>`;

      bookList.appendChild(li);

      document.getElementById(`btn-edit-${i}`).addEventListener("click", function() {
        startEdit(i);
      });
      document.getElementById(`btn-remove-${i}`).addEventListener("click", function() {
        removeBook(i);
      });
    }
  });
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ─── Event Listeners ──────────────────────────────────────────────────────────
function bindEvents() {
  btnLogin.addEventListener("click", handleLogin);
  btnLogout.addEventListener("click", handleLogout);
  btnToggle.addEventListener("click", togglePasswordVisibility);

  inputUser.addEventListener("input", function() {
    clearError(loginError);
    setErrorState(inputUser, false);
  });
  inputPass.addEventListener("input", function() {
    clearError(loginError);
    setErrorState(inputPass, false);
  });
  inputUser.addEventListener("keydown", function(e) {
    if (e.key === "Enter") inputPass.focus();
  });
  inputPass.addEventListener("keydown", function(e) {
    if (e.key === "Enter") handleLogin();
  });

  btnAddEnd.addEventListener("click", addBookEnd);
  btnAddStart.addEventListener("click", addBookStart);
  inputNewBook.addEventListener("keydown", function(e) {
    if (e.key === "Enter") addBookEnd();
  });
  inputNewBook.addEventListener("input", function() {
    clearError(listError);
  });
}

// ─── Init ─────────────────────────────────────────────────────────────────────
bindEvents();
renderList();