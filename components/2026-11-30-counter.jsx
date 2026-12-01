// 2026-11-30 — Counter: a simple counter with increment, decrement,
// reset, and an adjustable step size. Uses useState.
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => c - step);
  const reset = () => setCount(0);

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h2>Counter</h2>
      <p style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{count}</p>
      <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
        <button onClick={decrement}>- {step}</button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+ {step}</button>
      </div>
      <label style={{ display: "block", marginTop: "0.75rem" }}>
        Step size:{" "}
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => setStep(Math.max(1, Number(e.target.value) || 1))}
          style={{ width: "4rem" }}
        />
      </label>
    </div>
  );
}
