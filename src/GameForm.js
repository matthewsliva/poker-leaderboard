import React, { useState } from "react";

const POINTS = { 1: 10, 2: 7, 3: 5 };

function GameForm({ addGame }) {
  const [players, setPlayers] = useState({ first: "", second: "", third: "" });

  const handleChange = (e) => {
    setPlayers({ ...players, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newResults = [
      { player: players.first, position: 1, points: POINTS[1] },
      { player: players.second, position: 2, points: POINTS[2] },
      { player: players.third, position: 3, points: POINTS[3] },
    ];

    addGame(newResults);
    setPlayers({ first: "", second: "", third: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Enter Game Results</h2>
      <input
        type="text"
        name="first"
        placeholder="1st Place"
        value={players.first}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="second"
        placeholder="2nd Place"
        value={players.second}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="third"
        placeholder="3rd Place"
        value={players.third}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Game</button>
    </form>
  );
}

export default GameForm;
