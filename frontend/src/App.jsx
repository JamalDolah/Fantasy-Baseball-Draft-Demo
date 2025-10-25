import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [players, setPlayers] = useState([]);
  const [drafted, setDrafted] = useState([]);
  const [message, setMessage] = useState("");
  const [timeLeft, setTimeLeft] = useState(20);
  const [isDrafting, setIsDrafting] = useState(false);
  const [notification, setNotification] = useState("");



  // Fetch player data
  useEffect(() => {
    fetch("http://localhost:5000/players")
      .then((res) => res.json())
      .then((data) => setPlayers(data))
      .catch(() => setMessage("Failed to load players."));
  }, []);

// Timer for auto-draft
useEffect(() => {
  let timer;
  if (isDrafting && timeLeft > 0) {
    timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
  } else if (isDrafting && timeLeft === 0) {
    handleAutoDraft();
  }
  return () => clearTimeout(timer);
}, [timeLeft, isDrafting]);

// Auto-draft function
const handleAutoDraft = () => {
  if (players.length === 0) {
    setMessage("No players left to draft.");
    setIsDrafting(false);
    return;
  }

  const randomIndex = Math.floor(Math.random() * players.length);
  const playerToDraft = players[randomIndex];

  draftPlayer(playerToDraft.id, `⏰ Time expired! Auto-drafted ${playerToDraft.name}.`);
  setTimeLeft(20);
};


// Draft player
const draftPlayer = async (id, customMessage = null) => {
  const res = await fetch("http://localhost:5000/draft", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });
  const data = await res.json();

  if (res.ok) {
    setDrafted(data.draftedPlayers);
    setPlayers(data.availablePlayers);
    setMessage(customMessage ? customMessage : `${data.message}`);
    if (isDrafting) {
      setTimeLeft(20);
    }
  } else {
    setMessage(data.error);
  }
  };

  // Remove player
  const removePlayer = async (id) => {
    const res = await fetch(`http://localhost:5000/draft/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();

    setDrafted(data.draftedPlayers);
    setPlayers(data.availablePlayers);
    setMessage(`${data.message}`);
  };

  return (
  <div className="draft-container">
    <header className="header">
      <h1>Fantasy Baseball Draft Demo</h1>
      <p className="subtext">Build your dream team — 2025 Edition</p>
    </header>

    {/* Draft Controls */}
    <div className="draft-controls">
      {!isDrafting ? (
        <button
          className="start-btn"
          onClick={() => {
            setIsDrafting(true);
            setTimeLeft(20);
            setMessage("Draft started!");
          }}
        >
          Start Draft
        </button>
      ) : (
        <div className="timer">
          ⏳ Draft time remaining: <strong>{timeLeft}s</strong>
        </div>
      )}

      {/* Notification moved here */}
      {message && <div className="notification">{message}</div>}
    </div>

    <div className="columns">
      {/* Available Players */}
      <section className="player-list">
        <h2>Available Players</h2>
        <ul>
          {players.map((p) => (
            <li key={p.id} className="player-card">
              <div className="player-info">
                <strong>{p.name}</strong> ({p.team}) — {p.position}
                <p className="stats">
                  AVG: {p.avg} | HR: {p.hr} | RBI: {p.rbi}
                </p>
              </div>
              <button className="draft-btn" onClick={() => draftPlayer(p.id)}>
                Draft
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Drafted Team */}
      <section className="team-list">
        <h2>Your Team</h2>
        {drafted.length === 0 ? (
          <p className="empty">No players drafted yet.</p>
        ) : (
          <ul>
            {drafted.map((p) => (
              <li key={p.id} className="player-card">
                <div className="player-info">
                  <strong>{p.name}</strong> ({p.position})
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removePlayer(p.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  </div>
);

}

export default App;
