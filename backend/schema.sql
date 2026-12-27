CREATE EXTENSION IF NOT EXISTS unaccent;

CREATE TABLE composers (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL UNIQUE,
  birth_year  INT,
  death_year  INT
);

CREATE TABLE works (
  id               SERIAL PRIMARY KEY,
  composer_id      INT REFERENCES composers(id),
  title            TEXT NOT NULL,
  year             INT,
  instrumentation  TEXT NOT NULL,
  saxophones       TEXT[],
  score_url        TEXT,
  UNIQUE (composer_id, title)
);

CREATE TABLE sources (
  id        SERIAL PRIMARY KEY,
  work_id   INT NOT NULL REFERENCES works(id),
  citation  TEXT,
  url       TEXT
);