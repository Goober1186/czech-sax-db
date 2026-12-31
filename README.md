# Czech Music for Saxophone
 
A searchable catalog of Czech music for saxophone, compiled by Emily Davisdon.
 
**Live site:** https://goober1186.github.io/czech-sax-db/
 
## Features
 
- Search by title, composer or instrumentation
- Accent-insensitive search (`Jindrich` finds `Jindřich`)
- Filter by saxophone (soprano, alto, tenor or baritone), quartet or other chamber ensembles
- Source links where available
 
## How it works
 
```
CSV spreadsheet -> PostgreSQL -> works.json -> React site on GitHub Pages
```
 
The CSV is the master copy. A Python script loads it into PostgreSQL and a second script exports it to JSON. The published site reads that file and searches in the browser, so it needs no server.
 
`backend/main.py` is a FastAPI version of the search for local development. The published site does not use it.
 
**Built with:** React, TypeScript, Vite, Python, FastAPI, PostgreSQL, GitHub Actions
 
## Filter categories
 
| Option | What it shows |
|---|---|
| Soprano, Alto, Tenor, Baritone | Works whose instrumentation names that saxophone |
| Quartet | Works for four saxophones alone |
| Other chamber ensembles | Mixed or larger groups, including quartets with added players. Excludes solos, duos and works with orchestra or concert band |
 
A work can appear under more than one option. These rules are in `frontend/src/App.tsx` and work from the `Instrumentation` text, so keep its wording consistent (for example, `SATB Saxophone Quartet`). Commas mark a mixed ensemble.
 
## Project structure
 
| Path | Purpose |
|---|---|
| `data/Czech_Music_for_Saxophone.csv` | Master catalog |
| `backend/schema.sql` | Database tables |
| `backend/import_csv.py` | CSV to database |
| `backend/export_json.py` | Database to `works.json` |
| `backend/main.py` | Local search API |
| `frontend/src/App.tsx` | Search page |
| `frontend/public/works.json` | Data used by the site |
| `.github/workflows/deploy.yml` | Publishes the site on every push to `master` |
 
## First-time setup (Windows)
 
You need Python, Node.js and PostgreSQL.
 
1. In pgAdmin, create a database named `czech_sax` and run `backend/schema.sql` in its Query Tool.
2. Create `backend/.env` (never commit it):
 
   ```
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/czech_sax
   ```
 
3. Install dependencies, starting from the project root:
 
   ```powershell
   cd backend
   py -m venv .venv
   .venv\Scripts\Activate.ps1
   python -m pip install -r requirements.txt
   cd ..\frontend
   npm install
   ```
 
## Updating the catalog
 
1. Edit the spreadsheet and save it as **CSV UTF-8** to `data/Czech_Music_for_Saxophone.csv`.
2. Reload and export, from the project root:
 
   ```powershell
   cd backend
   .venv\Scripts\Activate.ps1
   python import_csv.py
   python export_json.py
   ```
 
3. Preview:
 
   ```powershell
   cd ..\frontend
   npm run dev
   ```
 
   Open http://localhost:5173/czech-sax-db/ and press `Ctrl+C` to stop.
 
4. Publish, from the project root:
 
   ```powershell
   cd ..
   git add data frontend/public/works.json
   git commit -m "Update catalog"
   git push
   ```
 
## CSV columns
 
| Column | Format |
|---|---|
| `Piece Name` | Required |
| `Composition Date` | Year only, or blank |
| `Composer` | `First Last`, or blank |
| `Birth/Death Dates` | `1925-2007`, `1967-` or blank |
| `Instrumentation` | Name the saxophone type if known |
| `Link to score` | Optional column: URL or blank |
| `Source` | URL or blank |
 
Column names must match exactly. A composer cannot have two works with the same title.
 
## Data notes
 
The catalog is a work in progress. Some composers, dates and instrumentations are unconfirmed. Check the source or publisher before relying on an entry.
 
## Troubleshooting
 
| Problem | Fix |
|---|---|
| `KeyError: 'DATABASE_URL'` | Check that `.env` is in `backend`, not in `.venv` |
| `KeyError` naming a column | Check the CSV column names |
| Error about a unique constraint | Remove the duplicate row |
| Site shows old data | Run the export, commit `works.json` and push |
| Deploy failed | Open the run in the repo's **Actions** tab |
 
