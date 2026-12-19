// 2026-12-18 — StepCounter: a counter with adjustable step size and min/max bounds.
import { useState } from "react";

export default function StepCounter({ min = 0, max = 100, initial = 0 }) {
  const [count, setCount] = useState(initial);
  const [step, setStep] = useState(1);

  const clamp = (value) => Math.min(max, Math.max(min, value));
  const increment = () => setCount((c) => clamp(c + step));
  const decrement = () => setCount((c) => clamp(c - step));
  const reset = () => setCount(initial);

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center", padding: 16 }}>
      <h2>{count}</h2>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={decrement} disabled={count <= min}>-{step}</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment} disabled={count >= max}>+{step}</button>
      </div>
      <label style={{ display: "block", marginTop: 12 }}>
        Step:{" "}
        <select value={step} onChange={(e) => setStep(Number(e.target.value))}>
          {[1, 2, 5, 10].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </label>
      <p style={{ color: "#666", fontSize: 13 }}>Range: {min} to {max}</p>
    </div>
  );
}
