// 2026-12-29 — New Year countdown: live days/hours/minutes/seconds until Jan 1, 2027.
import { useEffect, useState } from "react";

function getTimeLeft(target) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    done: diff === 0,
  };
}

export default function NewYearCountdown() {
  const target = new Date("2027-01-01T00:00:00").getTime();
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  if (time.done) return <p>Happy New Year 2027!</p>;

  const units = [
    ["Days", time.days],
    ["Hours", time.hours],
    ["Minutes", time.minutes],
    ["Seconds", time.seconds],
  ];

  return (
    <div style={{ fontFamily: "sans-serif", textAlign: "center" }}>
      <h2>Countdown to 2027</h2>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        {units.map(([label, value]) => (
          <div key={label} style={{ minWidth: 72, padding: 12, border: "1px solid #ddd", borderRadius: 8 }}>
            <div style={{ fontSize: 28, fontWeight: 700 }}>
              {String(value).padStart(2, "0")}
            </div>
            <div style={{ fontSize: 12, textTransform: "uppercase" }}>{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
