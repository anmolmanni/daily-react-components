// 2026-12-21 - DebouncedSearch: waits briefly after typing before filtering a list.
import { useEffect, useMemo, useState } from "react";

const ITEMS = ["React", "JavaScript", "TypeScript", "Node.js", "CSS", "HTML", "Git", "Accessibility"];

export default function DebouncedSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim().toLowerCase()), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(
    () => ITEMS.filter((item) => item.toLowerCase().includes(debouncedQuery)),
    [debouncedQuery]
  );

  return (
    <div>
      <label htmlFor="debounced-search">Search topics</label>
      <input
        id="debounced-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Start typing..."
      />
      {query.trim() !== debouncedQuery && <p>Searching...</p>}
      <ul>
        {results.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {results.length === 0 && <p>No topics match your search.</p>}
    </div>
  );
}
