export default function Header({ section, onNavigate }) {
  const links = [
    { id: 'todo', label: 'To-Do' },
    { id: 'notes', label: 'Notes' },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={(event) => event.preventDefault()} aria-label="Task and Notes home">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>Task <span className="brand-amp">&amp;</span> Notes</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(({ id, label }) => (
            <button
              className={`nav-link ${section === id ? 'active' : ''}`}
              key={id}
              onClick={() => onNavigate(id)}
              aria-current={section === id ? 'page' : undefined}
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
