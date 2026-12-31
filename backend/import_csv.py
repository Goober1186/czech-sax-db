import csv
import os
from pathlib import Path

import psycopg
from dotenv import load_dotenv

here = Path(__file__).parent
load_dotenv(here / ".env")
csv_path = here.parent / "data" / "Czech_Music_for_Saxophone.csv"

with open(csv_path, encoding="utf-8-sig", newline="") as f:
    rows = list(csv.DictReader(f))

with psycopg.connect(os.environ["DATABASE_URL"]) as conn:
    # Reload from scratch each time: the CSV is the master copy
    conn.execute("TRUNCATE sources, works, composers RESTART IDENTITY")

    for row in rows:
        row = {key: value.strip() for key, value in row.items()}

        composer_id = None
        if row["Composer"]:
            born, _, died = row["Birth/Death Dates"].partition("-")
            composer_id = conn.execute(
                """INSERT INTO composers (name, birth_year, death_year)
                   VALUES (%s, %s, %s)
                   ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
                   RETURNING id""",
                (row["Composer"], born or None, died or None),
            ).fetchone()[0]

        instruments = row["Instrumentation"]
        saxes = [s for s in ("soprano", "alto", "tenor", "baritone")
                 if s in instruments.lower()]

        work_id = conn.execute(
            """INSERT INTO works (composer_id, title, year,
                   instrumentation, saxophones, score_url)
               VALUES (%s, %s, %s, %s, %s, %s) RETURNING id""",
            (composer_id, row["Piece Name"], row["Composition Date"] or None,
             instruments, saxes, row.get("Link to score") or None),
        ).fetchone()[0]

        if row["Source"]:
            conn.execute(
                "INSERT INTO sources (work_id, url) VALUES (%s, %s)",
                (work_id, row["Source"]),
            )

print(f"Imported {len(rows)} works")