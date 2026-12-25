import { useEffect, useMemo, useState } from 'react';
import NoteForm from './NoteForm.jsx';
import NoteCard from './NoteCard.jsx';

const STORAGE_KEY = 'task-notes-notes';
const readNotes = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((note) => note && typeof note.id === 'string' && typeof note.title === 'string' && typeof note.content === 'string') : [];
  } catch {
    return [];
  }
};

export default function NotesApp() {
  const [notes, setNotes] = useState(readNotes);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(notes)), [notes]);

  const filteredNotes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return notes.filter((note) => !query || `${note.title} ${note.content}`.toLowerCase().includes(query));
  }, [notes, search]);

  const saveNote = ({ title, content, category }) => {
    const updatedAt = new Date().toISOString();
    if (editingNote) {
      setNotes((current) => current.map((note) => note.id === editingNote.id ? { ...note, title, content, category, updatedAt } : note));
    } else {
      setNotes((current) => [{ id: crypto.randomUUID(), title, content, category, createdAt: updatedAt, updatedAt }, ...current]);
    }
    closeForm();
  };
  const closeForm = () => { setEditingNote(null); setFormOpen(false); };
  const editNote = (note) => { setEditingNote(note); setFormOpen(true); };
  const deleteNote = (id) => setNotes((current) => current.filter((note) => note.id !== id));

  return (
    <section aria-labelledby="notes-heading">
      <div className="page-heading notes-heading">
        <div>
          <p className="eyebrow">A HOME FOR YOUR IDEAS</p>
          <h1 id="notes-heading">My Notes</h1>
          <p className="page-subtitle">Keep thoughts, reminders and inspiration close at hand.</p>
        </div>
        <button className="button button-primary" onClick={() => { setEditingNote(null); setFormOpen(true); }}><span aria-hidden="true">+</span> Add note</button>
      </div>
      <div className="notes-tools">
        <label className="search-box"><span aria-hidden="true" className="search-icon">⌕</span><input type="search" placeholder="Search your notes..." value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search notes by title or content" /></label>
        <span className="notes-count">{filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'}</span>
      </div>
      {formOpen && <NoteForm note={editingNote} onSave={saveNote} onCancel={closeForm} />}
      {filteredNotes.length ? <div className="notes-grid">{filteredNotes.map((note) => <NoteCard key={note.id} note={note} onEdit={editNote} onDelete={deleteNote} />)}</div> : <div className="empty-state"><span className="empty-icon note-empty-icon" aria-hidden="true">✎</span><h3>{search ? 'No notes found' : 'Start a fresh page'}</h3><p>{search ? 'Try a different search phrase.' : 'Capture an idea by adding your first note.'}</p></div>}
    </section>
  );
}
