// 2026-12-01 — ProgressBar
// A small animated progress bar: start / pause / reset controls, a
// percentage label, and a colour that shifts as it fills up.
import { useEffect, useRef, useState } from "react";

export default function ProgressBar({ durationMs = 5000, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + 1);
        if (next === 100) {
          setRunning(false);
          if (onComplete) onComplete();
        }
        return next;
      });
    }, durationMs / 100);
    return () => clearInterval(timerRef.current);
  }, [running, durationMs, onComplete]);

  function reset() {
    clearInterval(timerRef.current);
    setRunning(false);
    setProgress(0);
  }

  const colour =
    progress < 40 ? "#e0533d" : progress < 75 ? "#f5b301" : "#2e9e5b";

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: 320 }}>
      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progress"
        style={{
          height: 16,
          background: "#eee",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: colour,
            borderRadius: 8,
            transition: "width 0.1s linear",
          }}
        />
      </div>

      <p style={{ textAlign: "center" }}>{progress}% complete</p>

      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button type="button" onClick={() => setRunning(true)} disabled={running || progress === 100}>
          {progress === 0 ? "Start" : "Resume"}
        </button>
        <button type="button" onClick={() => setRunning(false)} disabled={!running}>
          Pause
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
