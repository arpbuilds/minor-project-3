import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const submit = (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onAdd(cleanTitle, dueDate);
    setTitle('');
    setDueDate('');
  };

  return (
    <form className="task-form panel" onSubmit={submit}>
      <label className="sr-only" htmlFor="new-task">What needs to get done?</label>
      <input id="new-task" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What needs to get done?" maxLength={180} />
      <label className="sr-only" htmlFor="task-due-date">Due date (optional)</label>
      <input className="date-input" id="task-due-date" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
      <button className="button button-primary add-task" type="submit"><span aria-hidden="true">+</span> Add task</button>
    </form>
  );
}
