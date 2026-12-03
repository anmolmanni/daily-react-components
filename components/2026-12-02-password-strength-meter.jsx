// 2026-12-02 — PasswordStrengthMeter: a password input with a live strength
// meter (checks length, mixed case, digits and symbols) plus a show/hide toggle.
import { useState } from "react";

const CHECKS = [
  { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
  { label: "Uppercase & lowercase letters", test: (pw) => /[a-z]/.test(pw) && /[A-Z]/.test(pw) },
  { label: "At least one number", test: (pw) => /\d/.test(pw) },
  { label: "At least one symbol", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];

const LEVELS = ["Too weak", "Weak", "Fair", "Good", "Strong"];
const COLORS = ["#e5484d", "#f76b15", "#ffb224", "#46a758", "#30a46c"];

export default function PasswordStrengthMeter() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const passed = CHECKS.filter((check) => check.test(password)).length;
  const level = password.length === 0 ? -1 : passed;

  return (
    <div style={{ maxWidth: 320, fontFamily: "sans-serif" }}>
      <label>
        Password
        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          <input
            type={visible ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type a password"
            style={{ flex: 1, padding: "8px 10px" }}
          />
          <button type="button" onClick={() => setVisible((v) => !v)}>
            {visible ? "Hide" : "Show"}
          </button>
        </div>
      </label>

      {password.length > 0 && (
        <>
          <div
            style={{
              height: 8,
              marginTop: 12,
              borderRadius: 4,
              background: "#e5e5e5",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${((passed + 1) / (CHECKS.length + 1)) * 100}%`,
                background: COLORS[passed],
                transition: "width 0.2s ease",
              }}
            />
          </div>
          <p style={{ margin: "6px 0 12px", color: COLORS[passed] }}>
            {LEVELS[passed]}
          </p>
        </>
      )}

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {CHECKS.map((check) => {
          const ok = check.test(password);
          return (
            <li key={check.label} style={{ color: ok ? "#30a46c" : "#888" }}>
              {ok ? "✓" : "○"} {check.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
