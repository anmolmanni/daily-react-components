// 2026-12-27 — Tabs: an accessible tab interface with keyboard arrow-key navigation.
import { useRef, useState } from "react";

const TABS = [
  {
    id: "overview",
    label: "Overview",
    heading: "Overview",
    body: "A quick summary of the project, its goals, and what is shipping next.",
  },
  {
    id: "details",
    label: "Details",
    heading: "Details",
    body: "The finer points: scope, constraints, and the decisions made so far.",
  },
  {
    id: "activity",
    label: "Activity",
    heading: "Activity",
    body: "Recent updates and changes, newest first.",
  },
];

export default function Tabs() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const tabRefs = useRef([]);
  const active = TABS.find((tab) => tab.id === activeId) || TABS[0];

  function onKeyDown(event, index) {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = TABS.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveId(TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 520 }}>
      <div role="tablist" aria-label="Project sections" style={{ display: "flex", gap: 4, borderBottom: "2px solid #e5e7eb" }}>
        {TABS.map((tab, index) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              style={{
                padding: "8px 14px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontWeight: selected ? 700 : 400,
                color: selected ? "#111827" : "#6b7280",
                borderBottom: selected ? "2px solid #2563eb" : "2px solid transparent",
                marginBottom: -2,
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`panel-${active.id}`}
        aria-labelledby={`tab-${active.id}`}
        style={{ padding: "16px 4px" }}
      >
        <h2 style={{ margin: "0 0 8px", fontSize: 18 }}>{active.heading}</h2>
        <p style={{ margin: 0, color: "#374151", lineHeight: 1.5 }}>{active.body}</p>
      </div>
    </div>
  );
}
