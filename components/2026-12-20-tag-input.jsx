// 2026-12-20 - TagInput: add and remove tags with duplicate and empty checks.
import { useState } from "react";

export default function TagInput({ initialTags = ["react", "hooks"] }) {
  const [tags, setTags] = useState(initialTags);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function addTag(event) {
    event.preventDefault();
    const tag = value.trim().toLowerCase();
    if (!tag) {
      setError("Enter a tag first.");
      return;
    }
    if (tags.includes(tag)) {
      setError("That tag is already added.");
      return;
    }
    setTags((current) => [...current, tag]);
    setValue("");
    setError("");
  }

  function removeTag(tagToRemove) {
    setTags((current) => current.filter((tag) => tag !== tagToRemove));
  }

  return (
    <div>
      <form onSubmit={addTag}>
        <label htmlFor="tag-input">Add a tag</label>
        <input
          id="tag-input"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="e.g. javascript"
        />
        <button type="submit">Add</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <ul>
        {tags.map((tag) => (
          <li key={tag}>
            {tag}{" "}
            <button type="button" onClick={() => removeTag(tag)} aria-label={`Remove ${tag}`}>
              x
            </button>
          </li>
        ))}
      </ul>
      <p>{tags.length} tag{tags.length === 1 ? "" : "s"} selected</p>
    </div>
  );
}
