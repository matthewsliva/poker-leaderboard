import React, { useState } from "react";
import Leaderboard from "./Leaderboard";
import GameForm from "./GameForm";

function App() {
  const [results, setResults] = useState([]);

  const addGame = (gameResults) => {
    setResults([...results, ...gameResults]);
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Poker League Tracker 🃏</h1>
      <GameForm addGame={addGame} />
      <Leaderboard results={results} />
    </div>
  );
}

export default App;
