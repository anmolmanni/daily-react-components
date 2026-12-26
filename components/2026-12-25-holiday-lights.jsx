// 2026-12-25 — HolidayLights: a toggleable string of holiday lights
// with steady, twinkle, and chase patterns driven by useEffect.
import { useEffect, useState } from "react";

const COLORS = ["#e63946", "#f4a261", "#2a9d8f", "#e9c46a", "#4361ee", "#ff70a6"];
const PATTERNS = ["steady", "twinkle", "chase"];
const BULB_COUNT = 12;

export default function HolidayLights() {
  const [isOn, setIsOn] = useState(true);
  const [pattern, setPattern] = useState("twinkle");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isOn || pattern === "steady") return undefined;
    const id = setInterval(() => setTick((t) => t + 1), 450);
    return () => clearInterval(id);
  }, [isOn, pattern]);

  const isLit = (index) => {
    if (!isOn) return false;
    if (pattern === "steady") return true;
    if (pattern === "twinkle") return (index + tick) % 2 === 0;
    return index % 3 === tick % 3; // chase
  };

  return (
    <section aria-label="Holiday lights">
      <div style={{ display: "flex", gap: "10px", padding: "16px 4px" }}>
        {Array.from({ length: BULB_COUNT }, (_, index) => {
          const color = COLORS[index % COLORS.length];
          const lit = isLit(index);
          return (
            <span
              key={index}
              aria-hidden="true"
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "50%",
                backgroundColor: lit ? color : "#d3d3d3",
                boxShadow: lit ? `0 0 14px 4px ${color}` : "none",
                transition: "background-color 200ms, box-shadow 200ms",
              }}
            />
          );
        })}
      </div>

      <button type="button" onClick={() => setIsOn((on) => !on)}>
        {isOn ? "Turn lights off" : "Turn lights on"}
      </button>

      <div role="group" aria-label="Light pattern" style={{ marginTop: "8px" }}>
        {PATTERNS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={pattern === name}
            onClick={() => setPattern(name)}
            style={{ marginRight: "6px", fontWeight: pattern === name ? "bold" : "normal" }}
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
