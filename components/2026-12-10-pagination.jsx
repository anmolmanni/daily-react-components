// 2026-12-10 — Pagination: page through a list of items with prev/next and numbered buttons.
import { useMemo, useState } from "react";

const ITEMS = Array.from({ length: 23 }, (_, i) => `Item ${i + 1}`);
const PAGE_SIZE = 5;

export default function Pagination() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(ITEMS.length / PAGE_SIZE);
  const visible = useMemo(
    () => ITEMS.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [page]
  );
  const goTo = (next) => setPage(Math.min(Math.max(next, 1), totalPages));

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 320 }}>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 12px" }}>
        {visible.map((item) => (
          <li key={item} style={{ padding: "8px 12px", borderBottom: "1px solid #e5e7eb" }}>
            {item}
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        <button type="button" onClick={() => goTo(page - 1)} disabled={page === 1}>
          Prev
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => goTo(n)}
            aria-current={n === page ? "page" : undefined}
            style={{
              fontWeight: n === page ? 700 : 400,
              background: n === page ? "#111827" : "#f3f4f6",
              color: n === page ? "#fff" : "#111827",
              border: "1px solid #d1d5db",
              borderRadius: 6,
              padding: "4px 10px",
              cursor: "pointer",
            }}
          >
            {n}
          </button>
        ))}
        <button type="button" onClick={() => goTo(page + 1)} disabled={page === totalPages}>
          Next
        </button>
      </div>
      <p style={{ color: "#6b7280", fontSize: 14 }}>
        Page {page} of {totalPages}
      </p>
    </div>
  );
}
