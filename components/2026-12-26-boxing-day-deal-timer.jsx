// 2026-12-26 — BoxingDayDealTimer: countdown to midnight with a claim state.
// Small self-contained React component using useState/useEffect, no dependencies.
import React, { useEffect, useState } from "react";

function msUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return Math.max(0, midnight - now);
}

function format(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

export default function BoxingDayDealTimer() {
  const [remaining, setRemaining] = useState(msUntilMidnight);
  const [claimed, setClaimed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setRemaining(msUntilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);

  const expired = remaining <= 0;

  return (
    <section style={{ fontFamily: "system-ui, sans-serif", maxWidth: 360, padding: 20, border: "1px solid #ddd", borderRadius: 12 }}>
      <h2 style={{ margin: "0 0 8px" }}>Boxing Day Deal</h2>
      <p style={{ margin: "0 0 12px", color: "#555" }}>
        {expired ? "This deal has ended." : `Ends tonight in ${format(remaining)}`}
      </p>
      <button
        type="button"
        disabled={expired || claimed}
        onClick={() => setClaimed(true)}
        style={{ padding: "8px 16px", borderRadius: 8, cursor: expired || claimed ? "default" : "pointer" }}
      >
        {claimed ? "Deal claimed" : expired ? "Expired" : "Claim deal"}
      </button>
      {claimed && <p style={{ marginTop: 12 }}>Nice — your deal is saved for today.</p>}
    </section>
  );
}
