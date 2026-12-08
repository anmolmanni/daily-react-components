// 2026-12-07 — SearchFilterList: a searchable list that filters items
// live as you type, using useState. Plain JSX, no external dependencies.
import { useState } from 'react';

const ITEMS = [
  'React',
  'JavaScript',
  'TypeScript',
  'Node.js',
  'Next.js',
  'Tailwind CSS',
  'Vite',
  'GraphQL',
];

export default function SearchFilterList() {
  const [query, setQuery] = useState('');

  const filtered = ITEMS.filter((item) =>
    item.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search technologies..."
        aria-label="Search technologies"
      />
      {filtered.length === 0 ? (
        <p>No results for &ldquo;{query}&rdquo;.</p>
      ) : (
        <ul>
          {filtered.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
      <p>
        {filtered.length} of {ITEMS.length} shown
      </p>
    </div>
  );
}
