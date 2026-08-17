// The two demo endpoints. They prove the plumbing works - the service is up,
// and the database answers - but they deliberately store nothing. Your first
// checkpoint replaces them with a real resource.
const { Router } = require("express");
const { Pool } = require("pg");

// The default matches the README's Docker command exactly, so the local path
// needs no setup at all. Point at any other PostgreSQL by setting DB_URL -
// the environment always wins, and nothing secret lives in this repository.
const pool = new Pool({
  connectionString:
    process.env.DB_URL || "postgresql://start:change-me@localhost:5432/start",
  connectionTimeoutMillis: 3000,
});

const router = Router();

router.get("/hello", (req, res) => {
  res.json({ service: "start-express-pg", message: "The service is up." });
});

router.get("/status", async (req, res, next) => {
  // One round trip to PostgreSQL through the pool. If this answers "up",
  // your DB_URL is wired correctly.
  try {
    const result = await pool.query("SELECT 1 AS one");
    const ok = result.rows.length === 1 && result.rows[0].one === 1;
    res.json({
      service: "start-express-pg",
      database: ok ? "up" : "unexpected answer",
    });
  } catch (err) {
    // Hand the failure to the central error handler with enough context for
    // a consistent, useful JSON answer.
    err.status = 503;
    err.code = "database_down";
    err.publicMessage =
      "Could not reach PostgreSQL. Is it running, and does DB_URL point at it?";
    next(err);
  }
});

module.exports = router;
