// 2026-12-22 - Toast notification that auto-dismisses after a few seconds.
import { useEffect, useRef, useState } from "react";

export default function Toast() {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = (id) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const showToast = (message) => {
    const id = nextId.current++;
    setToasts((prev) => [...prev, { id, message }]);
  };

  useEffect(() => {
    if (!toasts.length) return;
    const timer = setTimeout(() => dismiss(toasts[0].id), 3000);
    return () => clearTimeout(timer);
  }, [toasts]);

  return (
    <div>
      <button onClick={() => showToast("Saved successfully!")}>Show toast</button>
      <div style={{ position: "fixed", bottom: 16, right: 16, display: "grid", gap: 8 }}>
        {toasts.map((toast) => (
          <div key={toast.id} role="status" style={{ background: "#111", color: "#fff", padding: "10px 14px", borderRadius: 8 }}>
            {toast.message}{" "}
            <button onClick={() => dismiss(toast.id)} aria-label="Dismiss" style={{ marginLeft: 8 }}>×</button>
          </div>
        ))}
      </div>
    </div>
  );
}
