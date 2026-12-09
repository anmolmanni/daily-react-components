// 2026-12-08 — ThemeToggle: a light/dark theme switcher that toggles a
// "dark" class on document.body and remembers the choice in localStorage.
import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try {
      return window.localStorage.getItem('theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    try {
      window.localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      // storage unavailable — theme still applies for this session
    }
  }, [dark]);

  return (
    <button
      type="button"
      onClick={() => setDark((prev) => !prev)}
      aria-pressed={dark}
      style={{
        padding: '8px 16px',
        borderRadius: '999px',
        border: '1px solid #888',
        background: dark ? '#222' : '#fff',
        color: dark ? '#fff' : '#222',
        cursor: 'pointer',
      }}
    >
      {dark ? '☾ Dark mode' : '☀ Light mode'}
    </button>
  );
}
