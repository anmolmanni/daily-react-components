// 2026-12-15 — FetchList: fetches a list of posts with loading and error states.
import { useEffect, useState } from "react";

export default function FetchList({ limit = 5 }) {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setStatus("loading");
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=" + limit)
      .then((res) => {
        if (!res.ok) throw new Error("Request failed: " + res.status);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setPosts(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });
    return () => {
      cancelled = true;
    };
  }, [limit, reloadKey]);

  if (status === "loading") return <p role="status">Loading posts…</p>;
  if (status === "error")
    return (
      <div>
        <p>Could not load posts.</p>
        <button onClick={() => setReloadKey((k) => k + 1)}>Retry</button>
      </div>
    );

  return (
    <section aria-label="Latest posts">
      <h2>Latest posts</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
      <button onClick={() => setReloadKey((k) => k + 1)}>Refresh</button>
    </section>
  );
}
