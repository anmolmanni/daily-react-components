// 2026-12-09 — Toast: a small notification that pops up and auto-dismisses.
// Click a button to show a toast; it slides in, stays for 3 seconds, then fades out.

import { useState, useEffect } from "react";

export default function Toast() {
  const [toast, setToast] = useState(null);

  // Auto-dismiss the toast 3 seconds after it appears.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type) => {
    setToast({ id: Date.now(), message, type });
  };

  const colors = {
    success: "#16a34a",
    info: "#2563eb",
    error: "#dc2626",
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 16 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => showToast("Saved successfully!", "success")}>
          Success
        </button>
        <button onClick={() => showToast("Here is a quick update.", "info")}>
          Info
        </button>
        <button onClick={() => showToast("Something went wrong.", "error")}>
          Error
        </button>
      </div>

      {toast && (
        <div
          key={toast.id}
          role="status"
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            background: colors[toast.type],
            color: "#fff",
            padding: "12px 16px",
            borderRadius: 8,
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <span>{toast.message}</span>
          <button
            onClick={() => setToast(null)}
            aria-label="Dismiss"
            style={{
              background: "transparent",
              border: "none",
              color: "#fff",
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
