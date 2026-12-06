// 2026-12-05 — Tabs: a small accessible tab switcher.
// Click a tab (or use arrow keys) to switch the visible panel.
// Uses useState for the active tab; plain JSX, no dependencies.
import { useState } from "react";

const TABS = [
  { id: "overview", label: "Overview", content: "This is the overview panel. It shows a short summary of the topic." },
  { id: "details", label: "Details", content: "The details panel goes deeper: specs, numbers and anything worth a closer look." },
  { id: "faq", label: "FAQ", content: "Frequently asked questions live here, with short answers to common doubts." },
];

export default function Tabs() {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const activeTab = TABS.find((tab) => tab.id === activeId);

  const onKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
    if (nextIndex !== null) {
      event.preventDefault();
      setActiveId(TABS[nextIndex].id);
    }
  };

  return (
    <div>
      <div role="tablist" aria-label="Example tabs">
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={tab.id === activeId}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => setActiveId(tab.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            style={{
              padding: "8px 16px",
              marginRight: 4,
              cursor: "pointer",
              border: "1px solid #ccc",
              borderBottom: tab.id === activeId ? "2px solid #2563eb" : "1px solid #ccc",
              background: tab.id === activeId ? "#eff6ff" : "#fff",
              fontWeight: tab.id === activeId ? 600 : 400,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
        style={{ padding: 16, border: "1px solid #ccc", borderTop: "none" }}
      >
        {activeTab.content}
      </div>
    </div>
  );
}
