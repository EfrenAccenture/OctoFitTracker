import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api.js';

function Leaderboard() {
  // Codespaces API endpoint format: https://<codespace>-8000.app.github.dev/api/leaderboard
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/leaderboard/`);
        if (!response.ok) {
          throw new Error('Failed to load leaderboard');
        }
        const data = await response.json();
        setRows(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        setError(err.message || 'Unable to load leaderboard');
      } finally {
        setLoading(false);
      }
    }

    loadLeaderboard();
  }, []);

  if (loading) return <p className="text-muted">Loading leaderboard…</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h5 mb-3">Leaderboard</h2>
        <ul className="list-group list-group-flush">
          {rows.map((row) => (
            <li key={row._id || row.userId} className="list-group-item px-0">
              <strong>{row.username || row.name}</strong> — {row.points} pts
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Leaderboard;
