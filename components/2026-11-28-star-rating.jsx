// 2026-11-28 — StarRating
// A small interactive star-rating widget: hover to preview, click to set
// a rating out of 5, with a reset button and a text label of the choice.
import { useState } from "react";

const LABELS = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export default function StarRating({ maxStars = 5, onRate }) {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);

  const shown = hovered || rating;

  function handleClick(value) {
    setRating(value);
    if (onRate) onRate(value);
  }

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <div role="radiogroup" aria-label="Rate this">
        {Array.from({ length: maxStars }, (_, i) => {
          const value = i + 1;
          const filled = value <= shown;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={value === rating}
              aria-label={`${value} star${value > 1 ? "s" : ""}`}
              onClick={() => handleClick(value)}
              onMouseEnter={() => setHovered(value)}
              onMouseLeave={() => setHovered(0)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "2rem",
                color: filled ? "#f5b301" : "#ccc",
                padding: "0 2px",
              }}
            >
              ★
            </button>
          );
        })}
      </div>

      <p>
        {rating === 0
          ? "Tap a star to rate"
          : `You rated ${rating} / ${maxStars} — ${LABELS[rating]}`}
      </p>

      {rating > 0 && (
        <button type="button" onClick={() => setRating(0)}>
          Reset
        </button>
      )}
    </div>
  );
}
