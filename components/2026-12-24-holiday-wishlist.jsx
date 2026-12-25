// 2026-12-24 - HolidayWishlist: add, check off, and remove wishlist items with a remaining count.
import { useState } from "react";

const initialItems = [
  { id: 1, label: "Warm gloves", done: false },
  { id: 2, label: "Hot chocolate mix", done: true },
  { id: 3, label: "String lights", done: false },
];

export default function HolidayWishlist() {
  const [items, setItems] = useState(initialItems);
  const [draft, setDraft] = useState("");
  const remaining = items.filter((item) => !item.done).length;

  function addItem(event) {
    event.preventDefault();
    const label = draft.trim();
    if (!label) return;
    setItems((current) => [...current, { id: Date.now(), label, done: false }]);
    setDraft("");
  }

  function toggleItem(id) {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }

  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  return (
    <section style={{ fontFamily: "system-ui, sans-serif", maxWidth: 360 }}>
      <h2>Holiday wishlist</h2>
      <p>{remaining} item{remaining === 1 ? "" : "s"} still to get</p>
      <form onSubmit={addItem} style={{ display: "flex", gap: 8 }}>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add an item"
          aria-label="New wishlist item"
        />
        <button type="submit">Add</button>
      </form>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li key={item.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={{ flex: 1, textDecoration: item.done ? "line-through" : "none" }}>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggleItem(item.id)}
              />{" "}
              {item.label}
            </label>
            <button type="button" onClick={() => removeItem(item.id)} aria-label={`Remove ${item.label}`}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p>Your wishlist is empty.</p>}
    </section>
  );
}
