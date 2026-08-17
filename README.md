# start-express-pg

The starting point for the ingrid.fyi roadmap track that begins from a
running Express backend. This is the *before* state your track assumes: a
small Node.js service that runs on your machine, answers JSON, and talks to
PostgreSQL — and nothing more. The track teaches everything else.

**Everything here runs locally. No accounts, no sign-ups, no cloud** — just
Node.js and a PostgreSQL on your own computer.

**What's inside:** an Express application with a router serving two JSON
endpoints, PostgreSQL reached through a pooled client (configured entirely
by an environment variable), and one centralised error-handling middleware
through which every failure — even an unknown path — answers in the same
JSON shape.

## Run it

You need two things installed:

1. **Node.js 20 or newer** — check with `node --version`. Free from
   [nodejs.org](https://nodejs.org/) if you don't have it.
2. **A PostgreSQL to point at.** Pick whichever is easier:
   - **Docker (fastest):**
     `docker run -d --name start-pg -e POSTGRES_DB=start -e POSTGRES_USER=start -e POSTGRES_PASSWORD=change-me -p 5432:5432 postgres:16`
   - **PostgreSQL installed directly:** any version 14+. Create a database
     called `start` and a user that can use it.
   - **Prefer MySQL or MongoDB?** That swap is sanctioned by your track
     ("every checkpoint still applies") — switch the driver in
     `package.json` and the pool in `routes/api.js` accordingly.

Then, from the repository root:

```bash
npm install
npm start
```

That's it — the application's default connection matches the Docker command
above, so the local path needs no configuration. Using a different
PostgreSQL? Set `DB_URL` as shown in `.env.example` — it always overrides
the default.

## You're ready when

- `http://localhost:3000/api/hello` answers with JSON.
- `http://localhost:3000/api/status` answers `"database": "up"` — the
  service really reached your PostgreSQL.
- Any path you invent, like `http://localhost:3000/nope`, answers a JSON
  error in the same shape — that is the error middleware doing its job.

That's the whole starting point. Open your track and take the first
checkpoint.

## Deliberately not included

So that your checkpoints have their work to do, this starter ships **no
authentication, no automated tests, no request validation beyond manual
checks, no background jobs, no caching, and no deployment setup of any
kind** — and no database models at all: the two endpoints prove the
plumbing works, but they store nothing. Your first checkpoint changes that,
and later checkpoints teach containers, pipelines and deployment when it is
their turn.

---

Built for [ingrid.fyi](https://ingrid.fyi). MIT licensed — fork it, break
it, rebuild it; that is what it is for.
