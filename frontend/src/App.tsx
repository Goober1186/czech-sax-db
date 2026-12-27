import { useEffect, useState } from "react";
import "./App.css";

type Work = {
  id: number;
  title: string;
  year: number | null;
  instrumentation: string;
  composer: string | null;
  source_url: string | null;
};

export default function App() {
  const [query, setQuery] = useState("");
  const [sax, setSax] = useState("");
  const [works, setWorks] = useState<Work[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ q: query, sax });
    fetch(`/api/works?${params}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setWorks)
      .catch((e) => { if (e.name !== "AbortError") console.error(e); });
    return () => controller.abort();
  }, [query, sax]);

  return (
    <main>
      <h1>Czech Music for Saxophone</h1>
      <p>A research catalog compiled by Emily Davisdon</p>
      <div className="filters">
        <input value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Title, composer or instrument" aria-label="Search" />
        <select value={sax} onChange={(e) => setSax(e.target.value)}
          aria-label="Saxophone type">
          <option value="">All saxophones</option>
          <option value="soprano">Soprano</option>
          <option value="alto">Alto</option>
          <option value="tenor">Tenor</option>
          <option value="baritone">Baritone</option>
        </select>
      </div>
      <p>{works.length} works</p>
      <ul>
        {works.map((w) => (
          <li key={w.id}>
            <h2>{w.title}</h2>
            <p>{w.composer ?? "Composer not yet confirmed"}{w.year && ` · ${w.year}`}</p>
            <span>{w.instrumentation}
              {w.source_url && (
              <a href={w.source_url} target="_blank" rel="noreferrer"> View source</a>
              )}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}