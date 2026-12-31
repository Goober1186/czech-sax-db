import { useEffect, useState } from "react";
import "./App.css";

type Work = {
  id: number;
  title: string;
  year: number | null;
  instrumentation: string;
  saxophones: string[] | null;
  composer: string | null;
  source_url: string | null;
};

// Lowercase and strip accents, so "Jindrich" finds "Jindřich"
const plain = (s: string) =>
  s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const isChamber = (instrumentation: string) =>
  /quartet|saxophones|chamber ensemble|,/i.test(instrumentation) &&
  !/orchestra|concert band/i.test(instrumentation);

const isQuartet = (instrumentation: string) =>
  /^((satb )?saxophone quartet|four saxophones)$/i.test(instrumentation.trim());

export default function App() {
  const [query, setQuery] = useState("");
  const [sax, setSax] = useState("");
  const [all, setAll] = useState<Work[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}works.json`)
      .then((r) => r.json())
      .then(setAll)
      .catch(console.error);
  }, []);

  const works = all.filter((w) => {
  const matchesText = plain(
    `${w.title} ${w.composer ?? ""} ${w.instrumentation}`
  ).includes(plain(query.trim()));

  const matchesType =
    !sax ||
    (sax === "quartet"
      ? isQuartet(w.instrumentation)
      : sax === "other-chamber"
        ? isChamber(w.instrumentation) && !isQuartet(w.instrumentation)
        : w.saxophones?.includes(sax));

  return matchesText && matchesType;
});

  return (
    <main>
      <header>
        <h1>Czech Music for Saxophone</h1>
        <p>A research catalog compiled by Emily Davisdon</p>
      </header>

      <div className="filters">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Title, composer or instrument"
          aria-label="Search"
        />
        <select
          value={sax}
          onChange={(e) => setSax(e.target.value)}
          aria-label="Saxophone type"
        >
          <option value="">All Instrumentations</option>
          <option value="soprano">Soprano</option>
          <option value="alto">Alto</option>
          <option value="tenor">Tenor</option>
          <option value="baritone">Baritone</option>
          <option value="quartet">Quartet</option>
          <option value="other-chamber"> Other chamber ensembels</option>
        </select>
      </div>

      <p>{works.length} works</p>

      <ul>
        {works.map((w) => (
          <li key={w.id}>
            <h2>{w.title}</h2>
            <p>
              {w.composer ?? "Composer not yet confirmed"}
              {w.year && ` · ${w.year}`}
            </p>
            <span>{w.instrumentation}</span>
            {w.source_url && (
              <a href={w.source_url} target="_blank" rel="noreferrer">
                View source
              </a>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}