// 2026-12-13 — CopyToClipboardButton: copies a given text to the clipboard
// and shows brief "Copied" feedback, resetting after two seconds.
import { useEffect, useRef, useState } from "react";

export default function CopyToClipboardButton({
  text = "https://github.com/anmolmanni/daily-react-components",
  label = "Copy link",
}) {
  const [status, setStatus] = useState("idle"); // idle | copied | failed
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  async function handleCopy() {
    clearTimeout(timerRef.current);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers / non-secure contexts.
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timerRef.current = setTimeout(() => setStatus("idle"), 2000);
  }

  const buttonText =
    status === "copied" ? "Copied!" : status === "failed" ? "Copy failed" : label;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 420 }}>
      <code
        style={{
          display: "block",
          padding: "8px 10px",
          marginBottom: 8,
          background: "#f6f8fa",
          border: "1px solid #d0d7de",
          borderRadius: 6,
          overflowX: "auto",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        style={{
          padding: "8px 16px",
          border: "1px solid #d0d7de",
          borderRadius: 6,
          background: status === "copied" ? "#1a7f37" : "#f6f8fa",
          color: status === "copied" ? "#fff" : "#24292f",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        {buttonText}
      </button>
    </div>
  );
}
