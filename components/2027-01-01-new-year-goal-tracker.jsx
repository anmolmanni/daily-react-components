// 2027-01-01 — NewYearGoalTracker: a small goal checklist for the new year with add, toggle, and progress.
import React, { useMemo, useState } from "react";

export default function NewYearGoalTracker() {
  const [goals, setGoals] = useState([
    { id: 1, text: "Ship one small project this month", done: false },
    { id: 2, text: "Work out three times this week", done: false },
    { id: 3, text: "Read 20 pages today", done: true },
  ]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const completed = useMemo(() => goals.filter((goal) => goal.done).length, [goals]);
  const percent = goals.length === 0 ? 0 : Math.round((completed / goals.length) * 100);

  function addGoal(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) {
      setError("Write a goal first.");
      return;
    }
    setGoals((current) => [...current, { id: Date.now(), text, done: false }]);
    setDraft("");
    setError("");
  }

  function toggleGoal(id) {
    setGoals((current) =>
      current.map((goal) => (goal.id === id ? { ...goal, done: !goal.done } : goal))
    );
  }

  return (
    <section style={{ fontFamily: "system-ui, sans-serif", maxWidth: 420 }}>
      <h2>2027 goals</h2>
      <p>
        {completed} of {goals.length} done ({percent}%)
      </p>
      <div style={{ height: 8, background: "#e5e7eb", borderRadius: 999 }}>
        <div
          style={{
            height: "100%",
            width: `${percent}%`,
            background: "#16a34a",
            borderRadius: 999,
            transition: "width 200ms ease",
          }}
        />
      </div>

      <form onSubmit={addGoal} style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a goal"
          aria-label="Add a goal"
          style={{ flex: 1, padding: "8px 10px" }}
        />
        <button type="submit">Add</button>
      </form>
      {error && <p role="alert">{error}</p>}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {goals.map((goal) => (
          <li key={goal.id} style={{ padding: "8px 0" }}>
            <label>
              <input
                type="checkbox"
                checked={goal.done}
                onChange={() => toggleGoal(goal.id)}
              />{" "}
              <span style={{ textDecoration: goal.done ? "line-through" : "none" }}>
                {goal.text}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}
