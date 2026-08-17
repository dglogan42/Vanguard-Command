const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3001;

const DATA_FILE = path.join(__dirname, "leaderboard.json");
const CLIENT_DIST = path.join(__dirname, "..", "client", "dist");

app.use(express.json());

function readLeaderboard() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function writeLeaderboard(entries) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(entries, null, 2));
}

function topEntries(entries) {
  return [...entries].sort((a, b) => a.round - b.round).slice(0, 10);
}

// ---- API ----

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/leaderboard", (_req, res) => {
  res.json(topEntries(readLeaderboard()));
});

app.post("/api/leaderboard", (req, res) => {
  const { name, round } = req.body || {};
  if (typeof name !== "string" || !name.trim() || typeof round !== "number") {
    return res.status(400).json({ error: "name (string) and round (number) are required" });
  }
  const entries = readLeaderboard();
  entries.push({ name: name.trim().slice(0, 16).toUpperCase(), round, at: Date.now() });
  writeLeaderboard(entries);
  res.status(201).json(topEntries(entries));
});

// ---- Serve built client in production ----

if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(CLIENT_DIST, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.send(
      "Vanguard Protocol API is running. Run the client separately with `npm run dev` inside /client, " +
        "or run `npm run build` at the project root to generate a production build for this server to serve."
    );
  });
}

app.listen(PORT, () => {
  console.log(`Vanguard Protocol server listening on http://localhost:${PORT}`);
});
