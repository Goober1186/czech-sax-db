import { useEffect, useState } from "react";

type Work = { id: number; title: string; composer: string | null };

export default function App() {
  const [query, setQuery] = useState("");
  const [works, setWorks] = useState<Work[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/works?q=${encodeURIComponent(query)}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setWorks)
      .catch((e) => { if (e.name !== "AbortError") console.error(e); });
    return () => controller.abort();
  }, [query]);

  return (
    <main>
      <h1>Czech Music for Saxophone</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search title or composer"
        aria-label="Search title or composer"
      />
      <p>{works.length} works</p>
      <ul>
        {works.map((w) => (
          <li key={w.id}>{w.title}{w.composer && `, ${w.composer}`}</li>
        ))}
      </ul>
    </main>
  );
}