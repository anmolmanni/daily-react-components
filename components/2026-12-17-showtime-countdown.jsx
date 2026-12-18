// 2026-12-17 — ShowtimeCountdown: counts down to a movie showtime,
// then switches to a "now showing" state once it starts.
import { useEffect, useState } from "react";

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function ShowtimeCountdown({ title = "Movie", showtime }) {
  const target = new Date(showtime).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = target - now;
  if (Number.isNaN(target)) return <p>Set a valid showtime.</p>;
  if (diff <= 0) return <p>{title} — now showing. Enjoy!</p>;

  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);

  return (
    <div>
      <h3>{title}</h3>
      <p>
        Starts in {pad(hours)}:{pad(minutes)}:{pad(seconds)}
      </p>
    </div>
  );
}
