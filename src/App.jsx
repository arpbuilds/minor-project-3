import { useState } from 'react';
import Header from './components/Header.jsx';
import TodoApp from './components/TodoApp.jsx';
import NotesApp from './components/NotesApp.jsx';

export default function App() {
  const [section, setSection] = useState('todo');

  return (
    <div className="app-shell">
      <Header section={section} onNavigate={setSection} />
      <main className="main-content">
        {section === 'todo' ? <TodoApp /> : <NotesApp />}
      </main>
      <footer className="site-footer">A simple space to plan your day and keep your ideas.</footer>
    </div>
  );
}
