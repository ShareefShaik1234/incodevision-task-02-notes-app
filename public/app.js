const noteForm = document.getElementById('note-form');
const noteIdInput = document.getElementById('note-id');
const noteTitleInput = document.getElementById('note-title');
const noteContentInput = document.getElementById('note-content');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const notesList = document.getElementById('notes-list');

const API_URL = '/api/notes';

async function fetchNotes() {
  try {
    const res = await fetch(API_URL);
    const notes = await res.json();
    renderNotes(notes);
  } catch (err) {
    notesList.innerHTML = '<p class="empty-msg">Error loading notes.</p>';
  }
}

function renderNotes(notes) {
  if (!notes.length) {
    notesList.innerHTML = '<p class="empty-msg">No notes yet. Add your first note above!</p>';
    return;
  }

  notesList.innerHTML = notes
    .map(
      (note) => `
      <div class="note-card">
        <div>
          <h3>${escapeHTML(note.title)}</h3>
          <p>${escapeHTML(note.content)}</p>
        </div>
        <div>
          <div class="note-meta">Updated: ${new Date(note.updatedAt).toLocaleString()}</div>
          <div class="note-actions">
            <button class="btn secondary" onclick="editNote('${note._id}', '${escapeAttr(note.title)}', '${escapeAttr(note.content)}')">Edit</button>
            <button class="btn danger" onclick="deleteNote('${note._id}')">Delete</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

noteForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = noteIdInput.value;
  const title = noteTitleInput.value.trim();
  const content = noteContentInput.value.trim();

  if (!title || !content) return;

  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content }),
  });

  resetForm();
  fetchNotes();
});

window.editNote = (id, title, content) => {
  noteIdInput.value = id;
  noteTitleInput.value = title;
  noteContentInput.value = content;
  submitBtn.textContent = 'Update Note';
  cancelBtn.classList.remove('hidden');
  noteTitleInput.focus();
};

window.deleteNote = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchNotes();
};

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
  noteIdInput.value = '';
  noteForm.reset();
  submitBtn.textContent = 'Add Note';
  cancelBtn.classList.add('hidden');
}

function escapeHTML(str) {
  return str.replace(/[&<>"']/g, (tag) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[tag]));
}

function escapeAttr(str) {
  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

fetchNotes();