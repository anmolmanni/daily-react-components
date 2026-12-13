// 2026-12-12 — StarRating: an accessible 5-star rating input with hover preview,
// keyboard support (arrow keys), and a clear button. No external dependencies.
import { useState } from "react";

const LABELS = ["Poor", "Fair", "Good", "Very good", "Excellent"];

export default function StarRating({ initialValue = 0, onChange }) {
  const [value, setValue] = useState(initialValue);
  const [hovered, setHovered] = useState(0);
  const shown = hovered || value;

  const choose = (next) => {
    setValue(next);
    onChange?.(next);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      choose(Math.min(5, value + 1));
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      choose(Math.max(0, value - 1));
    }
  };

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Star rating"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseLeave={() => setHovered(0)}
        style={{ display: "inline-flex", gap: 4, outlineOffset: 4 }}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} star${star > 1 ? "s" : ""} — ${LABELS[star - 1]}`}
            onMouseEnter={() => setHovered(star)}
            onFocus={() => setHovered(star)}
            onBlur={() => setHovered(0)}
            onClick={() => choose(star === value ? 0 : star)}
            style={{
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: 32,
              lineHeight: 1,
              padding: 2,
              color: star <= shown ? "#f5a623" : "#c9ced6",
              transition: "color 120ms ease, transform 120ms ease",
              transform: star === hovered ? "scale(1.15)" : "scale(1)",
            }}
          >
            ★
          </button>
        ))}
      </div>
      <p aria-live="polite" style={{ margin: "8px 0 0", fontFamily: "sans-serif" }}>
        {shown ? `${shown} / 5 — ${LABELS[shown - 1]}` : "No rating yet"}
        {value > 0 && (
          <button
            type="button"
            onClick={() => choose(0)}
            style={{ marginLeft: 12, cursor: "pointer" }}
          >
            Clear
          </button>
        )}
      </p>
    </div>
  );
}
