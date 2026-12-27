import json, os
from pathlib import Path
import psycopg
from dotenv import load_dotenv
from psycopg.rows import dict_row

here = Path(__file__).parent
load_dotenv(here / ".env")
with psycopg.connect(os.environ["DATABASE_URL"], row_factory=dict_row) as conn:
    works = conn.execute("""
        SELECT w.id, w.title, w.year, w.instrumentation, w.saxophones,
               c.name AS composer,
               (SELECT s.url FROM sources s WHERE s.work_id = w.id LIMIT 1) AS source_url
        FROM works w LEFT JOIN composers c ON c.id = w.composer_id
        ORDER BY c.name, w.title""").fetchall()
out = here.parent / "frontend" / "public" / "works.json"
out.write_text(json.dumps(works, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Exported {len(works)} works")