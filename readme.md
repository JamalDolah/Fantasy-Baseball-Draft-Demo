# Fantasy Baseball Draft Demo

A full-stack demo application for running a fantasy baseball draft, tracking player stats, and calculating fantasy points.

---

## Features

- **Draft Interface:** Modern React frontend for drafting players and managing your team.
- **Live Timer & Auto-Draft:** Draft timer with auto-pick if time expires.
- **Player & Team Lists:** View available players and your drafted team, both centered and styled.
- **Notifications:** In-app notifications for draft actions.
- **Backend API:** Node.js/Express backend serving player data and handling draft logic.
- **Fantasy Scoring:** Python script to calculate fantasy points from player stats, callable from the backend.

---

## Project Structure

```
Fantasy Baseball Draft Demo/
├── backend/
│   ├── players.json            # Player pool with season stats
│   ├── player-stats.json       # Player game stats for scoring
│   ├── server.js               # Express backend API
│   └── scoring/
│       └── score-calc.py       # Fantasy points calculation script (Python)
├── frontend/
│   ├── src/
│   │   ├── App.jsx             # Main React app
│   │   └── App.css             # Styles
│   ├── index.html
│   └── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (for frontend and backend)
- [Python 3.8+](https://www.python.org/) (for fantasy scoring)
- [pip](https://pip.pypa.io/en/stable/) (for Python dependencies, if any)

---

### 1. Backend Setup

1. **Install dependencies:**

    ```sh
    cd backend
    npm install express cors
    ```

2. **Run the backend server:**

    ```sh
    node server.js
    ```

    The backend will be available at [http://localhost:5000](http://localhost:5000).

3. **Fantasy Points Calculation (standalone):**

    To calculate and print fantasy points from `player-stats.json`:

    ```sh
    cd backend/scoring
    python score-calc.py
    ```

    > The backend can also call this script automatically when you hit the `/calculate-points` endpoint.

---

### 2. Frontend Setup

1. **Install dependencies:**

    ```sh
    cd frontend
    npm install
    ```

2. **Start the React app:**

    ```sh
    npm run dev
    ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## API Endpoints

- `GET /players` — Get available players
- `POST /draft` — Draft a player (send `{ "id": playerId }`)
- `DELETE /draft/:id` — Remove a player from your team
- `POST /calculate-points` — Calculate fantasy points for drafted players (calls Python script)

---

## Fantasy Scoring

- **Batters:** Points for total bases, walks, runs, RBIs, steals; minus strikeouts.
- **Pitchers:** Points for innings, strikeouts, wins, saves, holds; minus earned runs, losses, hits, walks.

See [`backend/scoring/score-calc.py`](backend/scoring/score-calc.py) for details.

---

## Customization

- **Add/modify players:** Edit `backend/players.json` and `backend/player-stats.json`.
- **Change scoring:** Edit the logic in `score-calc.py`.

---

## Notes

- The backend keeps player and drafted lists in memory. Restarting the server will reset the draft.
- The backend expects Python to be installed and available as `python` in your system PATH for fantasy scoring.
- If you encounter file path issues, ensure you run backend commands from the `backend` directory.

---

## License

This project is for demo and educational purposes.

---

## Credits

- Built with [React](https://react.dev/), [Express](https://expressjs.com/), and [Python](https://www.python.org/).
- Fantasy scoring loosely based on ESPN standard rules.