import TodoItem from './TodoItem.jsx';

export default function TodoList({ tasks, onUpdate, onDelete }) {
  if (!tasks.length) {
    return <div className="empty-state"><span className="empty-icon" aria-hidden="true">✓</span><h3>Nothing on your list</h3><p>Add a task or try another filter.</p></div>;
  }
  return <ul className="task-list">{tasks.map((task) => <TodoItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />)}</ul>;
}
