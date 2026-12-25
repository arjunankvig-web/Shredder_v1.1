# Smart Paper Shredder Dashboard

A React dashboard for a smart paper shredder, with an Express and MongoDB backend. It shows the live shred count, remaining runtime and daily history, and has a control panel.

## What works today

| Feature | Status |
|---|---|
| Live count and runtime | Read from MongoDB every 3 seconds |
| Daily history | Read from MongoDB |
| Controls (start, stop, reverse, power, emergency stop) | Sent to the backend, which only logs them for now |
| Battery and bin level | Simulated in the browser |

> The on-screen emergency stop does not control any hardware yet. A real shredder needs a physical stop switch.

## Setup

You need Node.js 18 or later and a MongoDB database.

Backend:

```bash
cd frontend/backend
npm install
cp .env.example .env      # then add your own MongoDB address
npm start
```

Dashboard, in a second terminal:

```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000. If the backend is not at `http://localhost:5002`, set `REACT_APP_API_URL` before starting the dashboard.

## Publish the dashboard

`vercel.json` tells Vercel to build the dashboard from `frontend/`. Without a backend address, the published site runs as a demo. To connect it, set `REACT_APP_API_URL` in the Vercel project settings.

Never commit `.env`. It holds your database password.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/shredder/live` | Latest reading |
| GET | `/api/shredder/history` | Papers shredded per day |
| POST | `/api/shredder/command` | Send a command, such as `{"command": "start"}` |

Readings are stored with `count`, `runtimeRemaining` and `timestamp`. There is no endpoint for the shredder to submit readings yet, so they must be written to MongoDB directly.

## Tests

```bash
cd frontend
npm test
```
