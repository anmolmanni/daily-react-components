// 2026-12-23 — ProfileCard: a small profile card with follow toggle and expandable bio.
import { useState } from "react";

export default function ProfileCard({ name = "Alex Rivera", role = "Front-End Developer", bio = "Builds accessible React interfaces and small reusable components. Likes clean design, fast pages, and shipping one improvement at a time." }) {
  const [following, setFollowing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [followers, setFollowers] = useState(128);

  const toggleFollow = () => {
    setFollowing((prev) => {
      setFollowers((count) => count + (prev ? -1 : 1));
      return !prev;
    });
  };

  const initials = name.split(" ").map((part) => part[0]).slice(0, 2).join("");
  const shownBio = expanded ? bio : bio.slice(0, 72) + (bio.length > 72 ? "…" : "");

  return (
    <article style={{ maxWidth: 340, border: "1px solid #e5e7eb", borderRadius: 16, padding: 20, fontFamily: "system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div aria-hidden="true" style={{ width: 56, height: 56, borderRadius: "50%", background: "#2563eb", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 20 }}>
          {initials}
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: 18 }}>{name}</h2>
          <p style={{ margin: "2px 0 0", color: "#6b7280", fontSize: 14 }}>{role}</p>
        </div>
      </div>

      <p style={{ color: "#374151", lineHeight: 1.5, fontSize: 14 }}>{shownBio}</p>
      {bio.length > 72 && (
        <button type="button" onClick={() => setExpanded((v) => !v)} style={{ background: "none", border: "none", color: "#2563eb", cursor: "pointer", padding: 0, fontSize: 14 }}>
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
        <span style={{ fontSize: 14, color: "#6b7280" }}>
          <strong style={{ color: "#111827" }}>{followers}</strong> followers
        </span>
        <button
          type="button"
          onClick={toggleFollow}
          aria-pressed={following}
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            border: following ? "1px solid #d1d5db" : "none",
            background: following ? "#fff" : "#2563eb",
            color: following ? "#111827" : "#fff",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          {following ? "Following" : "Follow"}
        </button>
      </div>
    </article>
  );
}
