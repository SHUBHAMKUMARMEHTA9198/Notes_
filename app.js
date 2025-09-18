const authContainer = document.getElementById('authContainer');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

const appContainer = document.getElementById('appContainer');
const welcomeUser = document.getElementById('welcomeUser');
const logoutBtn = document.getElementById('logoutBtn');

const addNoteBtn = document.getElementById('addNoteBtn');
const noteText = document.getElementById('noteText');
const notesContainer = document.getElementById('notesContainer');
const searchBox = document.getElementById('searchBox');
const toggleThemeBtn = document.getElementById('toggleThemeBtn');

let currentUser = null;
let users = {}; // { username: { password: "123", notes: [] } }

// Load users from localStorage
function loadUsers() {
  const savedUsers = localStorage.getItem('multiUserAccounts');
  users = savedUsers ? JSON.parse(savedUsers) : {};
}

// Save users to localStorage
function saveUsers() {
  localStorage.setItem('multiUserAccounts', JSON.stringify(users));
}

// Display notes
function displayNotes() {
  if (!currentUser) return;
  notesContainer.innerHTML = '';
  users[currentUser].notes.forEach((note, index) => {
    const noteCard = document.createElement('div');
    noteCard.classList.add('note-card');
    noteCard.innerHTML = `
      <p>${note}</p>
      <div class="note-actions">
        <button class="edit-btn" onclick="editNote(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteNote(${index})">Delete</button>
      </div>
    `;
    notesContainer.appendChild(noteCard);
  });
}

// Add note
function addNote() {
  if (!noteText.value.trim() || !currentUser) return;
  users[currentUser].notes.push(noteText.value.trim());
  saveUsers();
  noteText.value = '';
  displayNotes();
}

// Delete note
function deleteNote(index) {
  users[currentUser].notes.splice(index, 1);
  saveUsers();
  displayNotes();
}

// Edit note
function editNote(index) {
  const newText = prompt("Edit your note:", users[currentUser].notes[index]);
  if (newText !== null) {
    users[currentUser].notes[index] = newText.trim();
    saveUsers();
    displayNotes();
  }
}

// Search
searchBox.addEventListener('input', () => {
  const query = searchBox.value.toLowerCase();
  document.querySelectorAll('.note-card').forEach(card => {
    const text = card.querySelector('p').textContent.toLowerCase();
    card.style.display = text.includes(query) ? 'block' : 'none';
  });
});

// Theme toggle
toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggleThemeBtn.textContent =
    document.body.classList.contains('dark') ? '☀️ Light Mode' : '🌙 Dark Mode';
});

// Register
registerBtn.addEventListener('click', () => {
  const username = document.getElementById('registerUsername').value.trim();
  const password = document.getElementById('registerPassword').value.trim();

  if (!username || !password) return alert("Fill all fields!");
  if (users[username]) return alert("Username already exists!");

  users[username] = { password, notes: [] };
  saveUsers();
  alert("Account created! Please login.");
  registerForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

// Login
loginBtn.addEventListener('click', () => {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (!users[username] || users[username].password !== password) {
    return alert("Invalid username or password!");
  }

  currentUser = username;
  welcomeUser.textContent = `Welcome, ${currentUser}`;
  authContainer.classList.add('hidden');
  appContainer.classList.remove('hidden');
  displayNotes();
});

// Logout
logoutBtn.addEventListener('click', () => {
  currentUser = null;
  appContainer.classList.add('hidden');
  authContainer.classList.remove('hidden');
});

// Switch forms
showRegister.addEventListener('click', () => {
  loginForm.classList.add('hidden');
  registerForm.classList.remove('hidden');
});

showLogin.addEventListener('click', () => {
  registerForm.classList.add('hidden');
  loginForm.classList.remove('hidden');
});

// Init
addNoteBtn.addEventListener('click', addNote);
loadUsers();
function showNotes() {
  let notesContainer = document.getElementById("notesContainer");
  notesContainer.innerHTML = "";

  // Get saved notes from localStorage
  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  // Show only the latest 6 notes
  let latestNotes = notes.slice(-6); // last 6 notes

  latestNotes.forEach((note, index) => {
    let noteDiv = document.createElement("div");
    noteDiv.classList.add("note");

    noteDiv.innerHTML = `
      <h3>${note.title || "Untitled Note"}</h3>
      <p>${note.text}</p>
      ${note.reminder ? `<small>⏰ Reminder: ${note.reminder}</small>` : ""}
      <button onclick="deleteNote(${notes.length - latestNotes.length + index})">Delete</button>
    `;

    notesContainer.appendChild(noteDiv);
  });
}

