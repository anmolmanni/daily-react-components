// 2026-12-11 - DropdownMenu: a dropdown menu that closes on outside click or Escape,
// tracks the selected option, and supports keyboard navigation with arrow keys.
import { useEffect, useRef, useState } from "react";

const OPTIONS = ["Profile", "Settings", "Notifications", "Help", "Sign out"];

export default function DropdownMenu() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(OPTIONS[0]);
  const [highlighted, setHighlighted] = useState(0);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const choose = (option) => {
    setSelected(option);
    setOpen(false);
  };

  const onButtonKeyDown = (event) => {
    if (!open && (event.key === "ArrowDown" || event.key === "Enter")) {
      event.preventDefault();
      setHighlighted(OPTIONS.indexOf(selected));
      setOpen(true);
      return;
    }
    if (!open) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlighted((h) => (h + 1) % OPTIONS.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((h) => (h - 1 + OPTIONS.length) % OPTIONS.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(OPTIONS[highlighted]);
    }
  };

  return (
    <div ref={rootRef} style={{ position: "relative", display: "inline-block", fontFamily: "sans-serif" }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onButtonKeyDown}
        style={{ padding: "8px 14px", cursor: "pointer" }}
      >
        {selected} {open ? "▲" : "▼"}
      </button>
      {open && (
        <ul
          role="menu"
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            margin: 0,
            padding: 4,
            listStyle: "none",
            minWidth: 180,
            background: "#fff",
            border: "1px solid #ccc",
            borderRadius: 6,
            boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
            zIndex: 10,
          }}
        >
          {OPTIONS.map((option, index) => (
            <li key={option}>
              <button
                type="button"
                role="menuitemradio"
                aria-checked={option === selected}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => choose(option)}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "8px 10px",
                  border: "none",
                  borderRadius: 4,
                  cursor: "pointer",
                  background: index === highlighted ? "#eef2ff" : "transparent",
                  fontWeight: option === selected ? 700 : 400,
                }}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
