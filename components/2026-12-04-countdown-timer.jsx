// 2026-12-04 — CountdownTimer: a small countdown timer with start, pause,
// reset and preset durations. Uses useState for the remaining time and
// useEffect for the one-second ticking interval.
import { useState, useEffect } from 'react';

const PRESETS = [60, 300, 600];

export default function CountdownTimer() {
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running, secondsLeft]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const display = `${minutes}:${String(seconds).padStart(2, '0')}`;

  return (
    <div>
      <h2>{display}</h2>
      <p>{secondsLeft === 0 ? "Time's up!" : running ? 'Counting down...' : 'Paused'}</p>
      <div>
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => { setSecondsLeft(preset); setRunning(false); }}
          >
            {preset / 60} min
          </button>
        ))}
      </div>
      <button onClick={() => setRunning((r) => !r)} disabled={secondsLeft === 0}>
        {running ? 'Pause' : 'Start'}
      </button>
      <button onClick={() => { setSecondsLeft(300); setRunning(false); }}>
        Reset
      </button>
    </div>
  );
}
