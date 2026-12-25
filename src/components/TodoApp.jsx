import { useEffect, useMemo, useState } from 'react';
import TodoForm from './TodoForm.jsx';
import TodoFilter from './TodoFilter.jsx';
import TodoList from './TodoList.jsx';

const STORAGE_KEY = 'task-notes-tasks';
const readTasks = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.filter((task) => task && typeof task.id === 'string' && typeof task.title === 'string') : [];
  } catch {
    return [];
  }
};

export default function TodoApp() {
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === 'all' || (filter === 'completed' ? task.completed : !task.completed)), [tasks, filter]);

  const addTask = (title, dueDate) => {
    setTasks((current) => [{ id: crypto.randomUUID(), title, dueDate, completed: false }, ...current]);
  };
  const updateTask = (id, changes) => setTasks((current) => current.map((task) => task.id === id ? { ...task, ...changes } : task));
  const deleteTask = (id) => setTasks((current) => current.filter((task) => task.id !== id));

  return (
    <section aria-labelledby="todo-heading">
      <div className="page-heading">
        <div>
          <p className="eyebrow">MAKE ROOM FOR WHAT MATTERS</p>
          <h1 id="todo-heading">My To-Do List</h1>
          <p className="page-subtitle">A little progress each day adds up to big results.</p>
        </div>
        <div className="stats" aria-label="Task statistics">
          <div className="stat"><span className="stat-value">{tasks.length}</span><span className="stat-label">Total</span></div>
          <div className="stat"><span className="stat-value">{completed}</span><span className="stat-label">Completed</span></div>
          <div className="stat"><span className="stat-value">{pending}</span><span className="stat-label">Pending</span></div>
        </div>
      </div>
      <TodoForm onAdd={addTask} />
      <div className="list-toolbar">
        <h2>Your tasks <span className="count-pill">{visibleTasks.length}</span></h2>
        <TodoFilter value={filter} onChange={setFilter} />
      </div>
      <TodoList tasks={visibleTasks} onUpdate={updateTask} onDelete={deleteTask} />
    </section>
  );
}
