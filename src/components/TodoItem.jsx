import { useState } from 'react';

const formatDate = (value) => value ? new Date(`${value}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';

export default function TodoItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [dueDate, setDueDate] = useState(task.dueDate || '');
  const save = (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onUpdate(task.id, { title: cleanTitle, dueDate });
    setEditing(false);
  };
  const cancel = () => { setTitle(task.title); setDueDate(task.dueDate || ''); setEditing(false); };

  return (
    <li className={`task-item ${task.completed ? 'is-complete' : ''}`}>
      <input className="task-checkbox" type="checkbox" checked={task.completed} onChange={(event) => onUpdate(task.id, { completed: event.target.checked })} aria-label={`${task.completed ? 'Mark pending' : 'Complete'}: ${task.title}`} />
      {editing ? (
        <form className="edit-task-form" onSubmit={save}>
          <input aria-label="Task title" value={title} onChange={(event) => setTitle(event.target.value)} autoFocus />
          <input aria-label="Due date" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
          <div className="item-actions"><button className="text-button save-button" type="submit">Save</button><button className="text-button" type="button" onClick={cancel}>Cancel</button></div>
        </form>
      ) : (
        <>
          <div className="task-copy"><span className="task-title">{task.title}</span><span className="task-meta"><span className={`status-dot ${task.completed ? 'done' : ''}`} />{task.completed ? 'Completed' : 'Pending'}{task.dueDate && <span className="due-date">Due {formatDate(task.dueDate)}</span>}</span></div>
          <div className="item-actions"><button className="text-button" type="button" onClick={() => setEditing(true)}>Edit</button><button className="text-button delete-button" type="button" onClick={() => onDelete(task.id)}>Delete</button></div>
        </>
      )}
    </li>
  );
}
