import React, { useEffect, useState } from "react";
import axios from "../utils/api";
import RankBadge from "../components/RankBadge";

const Leaderboard = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        // This URL will later point to your backend route, e.g., /api/leaderboard
        const response = await axios.get("/leaderboard");
        setLeaders(response.data);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
        setError("Unable to load leaderboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) return <div className="p-4 text-center">Loading leaderboard...</div>;
  if (error) return <div className="p-4 text-center text-red-500">{error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-center">🏆 Global Leaderboard</h2>

      <div className="flex justify-between items-center mb-3 font-semibold text-gray-700">
        <span>Rank</span>
        <span>Username</span>
        <span>Nation</span>
        <span>Points</span>
      </div>

      {leaders.length > 0 ? (
        leaders.map((player, index) => (
          <div
            key={player.id || index}
            className="flex justify-between items-center bg-white shadow-sm rounded-xl px-4 py-3 mb-2 hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-center gap-2">
              <RankBadge rank={index + 1} />
              <span className="font-medium">{index + 1}</span>
            </div>
            <span className="font-semibold text-gray-800">{player.username}</span>
            <span className="text-sm text-gray-600">{player.nation || "🌐 Global"}</span>
            <span className="font-bold text-indigo-600">{player.points}</span>
          </div>
        ))
      ) : (
        <div className="text-center text-gray-500">No players yet. Be the first!</div>
      )}
    </div>
  );
};

export default Leaderboard;

