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
def get_works():
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        return conn.execute(
            """SELECT w.id, w.title, c.name AS composer
               FROM works w
               LEFT JOIN composers c ON c.id = w.composer_id
               ORDER BY c.name, w.title"""
        ).fetchall()