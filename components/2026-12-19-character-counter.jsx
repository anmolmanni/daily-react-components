// 2026-12-19 - CharacterCounter: textarea with a live character limit, remaining count, and clear button.
import React, { useState } from "react";

export default function CharacterCounter({ limit = 280 }) {
  const [text, setText] = useState("");
  const remaining = limit - text.length;
  const nearLimit = remaining <= 20;
  const overLimit = remaining < 0;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 420 }}>
      <label htmlFor="character-counter" style={{ display: "block", marginBottom: 8, fontWeight: 600 }}>
        Write a short post
      </label>
      <textarea
        id="character-counter"
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={5}
        placeholder="Type something..."
        style={{
          width: "100%",
          boxSizing: "border-box",
          padding: 10,
          borderRadius: 8,
          border: `1px solid ${overLimit ? "#c0392b" : "#ccc"}`,
          resize: "vertical",
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
        <span style={{ color: overLimit ? "#c0392b" : nearLimit ? "#b7791f" : "#555" }}>
          {overLimit ? `${Math.abs(remaining)} over the limit` : `${remaining} characters left`}
        </span>
        <button type="button" onClick={() => setText("")} disabled={!text}>
          Clear
        </button>
      </div>
      <button type="button" disabled={!text.trim() || overLimit} style={{ marginTop: 12 }}>
        Post
      </button>
    </div>
  );
}
