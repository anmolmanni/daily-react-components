// 2026-12-30 — StarRating: clickable 5-star rating with hover preview and clear button.
import React, { useState } from "react";

export default function StarRating({ max = 5, label = "Rate this" }) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const shown = hovered || rating;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif" }}>
      <p style={{ margin: "0 0 8px" }}>{label}</p>
      <div role="radiogroup" aria-label={label} onMouseLeave={() => setHovered(0)}>
        {Array.from({ length: max }, (_, i) => i + 1).map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={rating === value}
            aria-label={`${value} star${value > 1 ? "s" : ""}`}
            onMouseEnter={() => setHovered(value)}
            onFocus={() => setHovered(value)}
            onBlur={() => setHovered(0)}
            onClick={() => setRating(value === rating ? 0 : value)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 32,
              lineHeight: 1,
              padding: 2,
              color: value <= shown ? "#f5a623" : "#ccc",
            }}
          >
            {value <= shown ? "\u2605" : "\u2606"}
          </button>
        ))}
      </div>
      <p style={{ margin: "8px 0 0", color: "#555" }}>
        {rating ? `You rated ${rating} of ${max}` : "No rating yet — click a star."}
      </p>
      {rating > 0 && (
        <button type="button" onClick={() => setRating(0)} style={{ marginTop: 8 }}>
          Clear rating
        </button>
      )}
    </div>
  );
}
