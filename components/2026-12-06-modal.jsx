// 2026-12-06 — Modal: a reusable dialog with overlay-click and Escape-key
// close, focus on the close button when opened, and a confirm action.
import { useState, useEffect, useRef } from "react";

export default function Modal() {
  const [isOpen, setIsOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const closeButtonRef = useRef(null);

  // Close on Escape and focus the close button when the modal opens.
  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const confirm = () => {
    setConfirmed(true);
    setIsOpen(false);
  };

  return (
    <div style={{ fontFamily: "sans-serif", padding: 16 }}>
      <button onClick={() => setIsOpen(true)}>Open modal</button>
      {confirmed && <p>Confirmed! The modal action ran.</p>}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              background: "#fff",
              padding: 24,
              borderRadius: 8,
              maxWidth: 360,
            }}
          >
            <h2>Delete this item?</h2>
            <p>This action cannot be undone.</p>
            <button ref={closeButtonRef} onClick={() => setIsOpen(false)}>
              Cancel
            </button>{" "}
            <button onClick={confirm}>Confirm</button>
          </div>
        </div>
      )}
    </div>
  );
}
