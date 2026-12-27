import os
from pathlib import Path

import psycopg
from dotenv import load_dotenv
from fastapi import FastAPI
from psycopg.rows import dict_row

load_dotenv(Path(__file__).parent / ".env")
DATABASE_URL = os.environ["DATABASE_URL"]

app = FastAPI()

@app.get("/api/works")
def get_works(q: str = "", sax: str = ""):
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        return conn.execute(
            """SELECT w.id, w.title, w.year, w.instrumentation, c.name AS composer,
                      (SELECT s.url FROM sources s WHERE s.work_id = w.id LIMIT 1) AS source_url
               FROM works w
               LEFT JOIN composers c ON c.id = w.composer_id
               WHERE (unaccent(w.title) ILIKE unaccent(%(term)s::text)
                   OR unaccent(c.name) ILIKE unaccent(%(term)s::text)
                   OR w.instrumentation ILIKE %(term)s::text)
                 AND (%(sax)s::text = '' OR %(sax)s::text = ANY(w.saxophones))
               ORDER BY c.name, w.title""",
            {"term": f"%{q.strip()}%", "sax": sax},
        ).fetchall()