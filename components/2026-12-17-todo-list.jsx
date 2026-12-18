// 2026-12-17 — TodoList: add tasks, toggle them done, filter by status, and remove finished items.
import { useMemo, useState } from "react";

const FILTERS = ["all", "active", "done"];

export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review today's pull request", done: false },
    { id: 2, text: "Push the daily component", done: true },
  ]);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("all");

  const visible = useMemo(
    () =>
      tasks.filter((task) =>
        filter === "all" ? true : filter === "done" ? task.done : !task.done
      ),
    [tasks, filter]
  );

  const remaining = tasks.filter((task) => !task.done).length;

  function addTask(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setDraft("");
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <section style={{ fontFamily: "system-ui, sans-serif", maxWidth: 420 }}>
      <h2>Todo list</h2>
      <form onSubmit={addTask} style={{ display: "flex", gap: 8 }}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a task"
          aria-label="New task"
          style={{ flex: 1, padding: "8px 10px" }}
        />
        <button type="submit">Add</button>
      </form>

      <div style={{ display: "flex", gap: 8, margin: "12px 0" }}>
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            style={{ fontWeight: filter === name ? 700 : 400 }}
          >
            {name[0].toUpperCase() + name.slice(1)}
          </button>
        ))}
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {visible.map((task) => (
          <li
            key={task.id}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              aria-label={`Mark ${task.text} as ${task.done ? "active" : "done"}`}
            />
            <span
              style={{
                flex: 1,
                textDecoration: task.done ? "line-through" : "none",
                color: task.done ? "#6b7280" : "inherit",
              }}
            >
              {task.text}
            </span>
            <button type="button" onClick={() => removeTask(task.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      {visible.length === 0 && <p>No {filter} tasks.</p>}
      <p>
        {remaining} {remaining === 1 ? "task" : "tasks"} remaining
      </p>
    </section>
  );
}
