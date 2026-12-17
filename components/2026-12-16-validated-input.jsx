// 2026-12-16 — ValidatedInput: email input with live validation and a submit state.
import { useState } from "react";

export default function ValidatedInput() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const showError = email.length > 0 && !isValid;

  function handleSubmit(event) {
    event.preventDefault();
    if (isValid) setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 360 }}>
        <p>Thanks — we will send updates to {email}.</p>
        <button type="button" onClick={() => { setEmail(""); setSubmitted(false); }}>
          Use a different email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ fontFamily: "system-ui, sans-serif", maxWidth: 360 }}>
      <label htmlFor="validated-email" style={{ display: "block", marginBottom: 6 }}>
        Email address
      </label>
      <input
        id="validated-email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        aria-invalid={showError}
        style={{ width: "100%", padding: "8px 10px", border: `1px solid ${showError ? "#c0392b" : "#999"}`, borderRadius: 6 }}
      />
      {showError && <p style={{ color: "#c0392b", margin: "6px 0" }}>Enter a valid email address.</p>}
      <button type="submit" disabled={!isValid} style={{ marginTop: 10, padding: "8px 14px" }}>
        Subscribe
      </button>
    </form>
  );
}
