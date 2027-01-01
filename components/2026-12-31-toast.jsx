// 2026-12-31 - Toast: a small toast notification that appears on click and auto-dismisses.
import { useEffect, useRef, useState } from "react";

export default function Toast() {
  const [visible, setVisible] = useState(false);
  const timer = useRef(null);

  const show = () => {
    setVisible(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setVisible(false), 3000);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 24 }}>
      <button onClick={show} style={{ padding: "8px 16px", cursor: "pointer" }}>
        Show toast
      </button>
      {visible && (
        <div
          role="status"
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            background: "#111827",
            color: "#fff",
            padding: "12px 16px",
            borderRadius: 8,
            boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
            display: "flex",
            gap: 12,
            alignItems: "center",
          }}
        >
          <span>Saved successfully</span>
          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss"
            style={{ background: "none", border: "none", color: "#fff", cursor: "pointer" }}
          >
            x
          </button>
        </div>
      )}
    </div>
  );
}
