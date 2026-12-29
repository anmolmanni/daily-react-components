// 2026-12-28 - SearchFilter: filter a list of items as you type, with a clear button and empty state.
import { useMemo, useState } from "react";

const ITEMS = [
  "Apple", "Apricot", "Avocado", "Banana", "Blueberry",
  "Cherry", "Grape", "Kiwi", "Lemon", "Mango",
  "Orange", "Peach", "Pear", "Plum", "Strawberry",
];

export default function SearchFilter() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter((item) => item.toLowerCase().includes(q));
  }, [query]);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 320 }}>
      <label htmlFor="search-filter-input" style={{ display: "block", marginBottom: 8 }}>
        Search fruits
      </label>
      <div style={{ display: "flex", gap: 8 }}>
        <input
          id="search-filter-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type to filter..."
          style={{ flex: 1, padding: "8px 10px" }}
        />
        {query && (
          <button type="button" onClick={() => setQuery("")}>
            Clear
          </button>
        )}
      </div>
      <p style={{ color: "#555", fontSize: 14 }}>
        {results.length} of {ITEMS.length} shown
      </p>
      {results.length === 0 ? (
        <p>No matches for &ldquo;{query}&rdquo;.</p>
      ) : (
        <ul style={{ paddingLeft: 20 }}>
          {results.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
