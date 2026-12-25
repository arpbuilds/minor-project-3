import { useEffect, useState } from 'react';

const categories = ['Personal', 'Study', 'Work', 'Other'];

export default function NoteForm({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [category, setCategory] = useState(note?.category || 'Personal');
  useEffect(() => { setTitle(note?.title || ''); setContent(note?.content || ''); setCategory(note?.category || 'Personal'); }, [note]);

  const submit = (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle || !cleanContent) return;
    onSave({ title: cleanTitle, content: cleanContent, category });
  };

  return (
    <form className="note-form panel" onSubmit={submit}>
      <div className="form-heading"><div><p className="eyebrow">{note ? 'MAKE AN UPDATE' : 'SAVE A THOUGHT'}</p><h2>{note ? 'Edit note' : 'New note'}</h2></div><button className="icon-button" type="button" aria-label="Close note form" onClick={onCancel}>×</button></div>
      <label htmlFor="note-title">Title</label>
      <input id="note-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Give your note a title" maxLength={100} required />
      <label htmlFor="note-content">Content</label>
      <textarea id="note-content" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Write your thoughts here..." rows="5" required />
      <label htmlFor="note-category">Category</label>
      <select id="note-category" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
      <div className="form-actions"><button className="button button-quiet" type="button" onClick={onCancel}>Cancel</button><button className="button button-primary" type="submit">Save note</button></div>
    </form>
  );
}
