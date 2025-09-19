import React from "react";
import "./Leaderboard.css";

function Leaderboard({ results }) {
  const scores = {};

  results.forEach((r) => {
    if (!scores[r.player]) {
      scores[r.player] = { points: 0, wins: 0, top3: 0 };
    }
    scores[r.player].points += r.points;
    if (r.position === 1) scores[r.player].wins++;
    if (r.position <= 3) scores[r.player].top3++;
  });

  const sorted = Object.entries(scores)
    .map(([player, stats]) => ({ player, ...stats }))
    .sort((a, b) => b.points - a.points);

  return (
    <div>
      <h2>Leaderboard</h2>
      <table className="leaderboard">
        <thead>
          <tr>
            <th>Rank</th>
            <th>Player</th>
            <th>Points</th>
            <th>Wins</th>
            <th>Top 3s</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr key={row.player}>
              <td>{i + 1}</td>
              <td>{row.player}</td>
              <td>{row.points}</td>
              <td>{row.wins}</td>
              <td>{row.top3}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Leaderboard;
