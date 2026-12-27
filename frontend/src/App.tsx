import { useEffect, useState } from "react";

type Work = { id: number; title: string; composer: string };

export default function App() {
  const [works, setWorks] = useState<Work[]>([]);
  useEffect(() => {
    fetch("/api/works").then((r) => r.json()).then(setWorks);
  }, []);
  return (
    <ul>
      {works.map((w) => <li key={w.id}>{w.title}, {w.composer}</li>)}
    </ul>
  );
}