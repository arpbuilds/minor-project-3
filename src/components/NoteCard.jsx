const formatTimestamp = (value) => {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
};

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-card-top"><span className={`category-tag category-${(note.category || 'Other').toLowerCase()}`}>{note.category || 'Other'}</span><button className="icon-button note-menu" aria-label={`Edit ${note.title}`} onClick={() => onEdit(note)}>•••</button></div>
      <h2>{note.title}</h2>
      <p className="note-content">{note.content}</p>
      <div className="note-card-bottom"><span className="note-timestamp" title={`Created ${formatTimestamp(note.createdAt)}`}>Updated {formatTimestamp(note.updatedAt || note.createdAt)}</span><div className="note-actions"><button className="text-button" onClick={() => onEdit(note)}>Edit</button><button className="text-button delete-button" onClick={() => onDelete(note.id)}>Delete</button></div></div>
    </article>
  );
}
