// 2026-11-29 — DropdownMenu: a button that opens a small menu of options.
// Closes on outside click or Escape, and shows the selected option.
import { useState, useEffect, useRef } from "react";

const OPTIONS = ["Profile", "Settings", "Notifications", "Log out"];

export default function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Profile");
  const menuRef = useRef(null);

  // Close the menu when clicking anywhere outside it, or pressing Escape.
  useEffect(() => {
    if (!open) return;

    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open ]);

  function choose(option) {
    setSelected(option);
    setOpen(false);
  }

  return (
    <div ref={menuRef} style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        style={{ padding: "8px 14px", cursor: "pointer" }}
      >
        {selected} {open ? "▴" : "▾"}
      </button>

      {open && (
        <ul
          role="menu"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            margin: "4px 0 0",
            padding: "4px 0",
            listStyle: "none",
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: "6px",
            minWidth: "160px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          }}
        >
          {OPTIONS.map((option) => (
            <li key={option} role="menuitem">
              <button
                type="button"
                onClick={() => choose(option)}
                style={{
                  display: "block",
                  width: "100%",
                  padding: "8px 12px",
                  textAlign: "left",
                  background: option === selected ? "#eef4ff" : "transparent",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>Selected: {selected}</p>
    </div>
  );
}
