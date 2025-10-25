// server.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { spawn } = require("child_process");

const app = express();
app.use(cors());
app.use(express.json());

// --- Load Player Data ---
const players = JSON.parse(fs.readFileSync("players.json", "utf-8"));

// In-memory data
let draftedPlayers = [];

// --- API ROUTES ---

// Get all available players
app.get("/players", (req, res) => {
  res.json(players);
});

// Draft a player
app.post("/draft", (req, res) => {
  const playerId = req.body.id;
  const playerIndex = players.findIndex(p => p.id === playerId);

  if (playerIndex === -1)
    return res.status(404).json({ error: "Player not found" });

  const player = players[playerIndex];

  // Prevent duplicate drafts
  if (draftedPlayers.find(p => p.id === playerId))
    return res.status(400).json({ error: "Player already drafted" });

  // ✅ Move player from available to drafted
  draftedPlayers.push(player);
  players.splice(playerIndex, 1);

  res.json({
    message: "Player drafted",
    draftedPlayers,
    availablePlayers: players
  });
});

// Remove a player
app.delete("/draft/:id", (req, res) => {
  const playerId = parseInt(req.params.id);

  const playerIndex = draftedPlayers.findIndex(p => p.id === playerId);
  if (playerIndex === -1)
    return res.status(404).json({ error: "Player not found in drafted list" });

  // ✅ Move player back to available list
  const [removedPlayer] = draftedPlayers.splice(playerIndex, 1);
  players.push(removedPlayer);

  res.json({
    message: "Player removed",
    draftedPlayers,
    availablePlayers: players
  });
});

// Calculate fantasy points (Python connection placeholder)
app.post("/calculate-points", (req, res) => {
  const py = spawn("python", ["scoring/score_calc.py"]);
  let data = "";

  py.stdin.write(JSON.stringify(draftedPlayers));
  py.stdin.end();

  py.stdout.on("data", chunk => (data += chunk));
  py.on("close", () => {
    try {
      res.json(JSON.parse(data));
    } catch (err) {
      res.status(500).json({ error: "Failed to parse Python response" });
    }
  });
});

// --- SERVER ---
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

