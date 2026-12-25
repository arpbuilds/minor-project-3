const filters = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'completed', label: 'Completed' },
];

export default function TodoFilter({ value, onChange }) {
  return (
    <div className="filter-group" aria-label="Filter tasks">
      {filters.map(({ id, label }) => <button key={id} className={`filter-button ${value === id ? 'selected' : ''}`} onClick={() => onChange(id)} aria-pressed={value === id}>{label}</button>)}
    </div>
  );
}
