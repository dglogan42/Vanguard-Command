# Vanguard Protocol

A turn-based squad tactics game: grid movement + ranged combat (Mario + Rabbids), a
card-based ability system you draw from each round (Marvel's Midnight Suns), and a
small persistent squad with distinct roles (Girls' Frontline).

**Stack:** React (Vite) client + Node/Express API server. The server exposes a small
leaderboard API and serves the built client in production.

```
vanguard-protocol/
├── client/          React app (Vite) — the game itself
│   └── src/
│       ├── game/          pure game logic (grid, combat, cards, enemy AI)
│       └── components/    UI components
├── server/          Express API (leaderboard) + static file server
│   ├── index.js
│   └── leaderboard.json   simple file-based storage for run times
└── package.json     root scripts that run both together
```

## Setup

Requires Node 18+.

```bash
npm run install:all
```

This installs the root (server) dependencies and the client dependencies in one go.

## Run in development

```bash
npm run dev
```

This starts the Express API on `http://localhost:3001` and the Vite dev server
(with hot reload) on `http://localhost:5173`. The client proxies `/api/*` requests
to the Express server automatically — just open `http://localhost:5173`.

## Run in production

```bash
npm run build   # builds the React client into client/dist
npm start       # starts Express on http://localhost:3001, serving the built client + API
```

Set `PORT` to change the port Express listens on, e.g. `PORT=8080 npm start`.

## How to play

- Click one of your squad members (cyan tokens) to select them.
- Click a highlighted tile to move, then click a red-outlined hostile to fire on it.
- Each round you draw 3 tactical cards and get 3 energy — click a card, then click
  a valid target to play it (heal, shield, buff, extra activation, or an area attack).
- Click **END ROUND** once your squad has acted, or use **HOLD** to skip a unit's turn.
- Obstacles (hazard-striped tiles) block movement and reduce damage to units next to them.
- Clear the sector to log your run — round count — to the command leaderboard.

## Extending it

- `client/src/game/constants.js` — add units, tune stats, add new cards to `CARD_POOL`.
- `client/src/game/engine.js` — pure functions for movement, combat, and card effects;
  add a `case` to `applyCardEffect` for new card behavior.
- `server/index.js` — swap the JSON-file leaderboard for a real database if you want
  this to survive beyond a single machine, or add more endpoints (e.g. save/load a run).
