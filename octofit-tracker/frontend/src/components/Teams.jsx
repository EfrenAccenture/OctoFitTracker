import { useEffect, useState } from 'react';
import { getApiBaseUrl } from '../utils/api.js';

function Teams() {
  // Codespaces API endpoint format: https://<codespace>-8000.app.github.dev/api/teams
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadTeams() {
      try {
        const response = await fetch(`${getApiBaseUrl()}/api/teams/`);
        if (!response.ok) {
          throw new Error('Failed to load teams');
        }
        const data = await response.json();
        setTeams(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        setError(err.message || 'Unable to load teams');
      } finally {
        setLoading(false);
      }
    }

    loadTeams();
  }, []);

  if (loading) return <p className="text-muted">Loading teams…</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h2 className="h5 mb-3">Teams</h2>
        <ul className="list-group list-group-flush">
          {teams.map((team) => (
            <li key={team._id || team.id} className="list-group-item px-0">
              <strong>{team.name}</strong> — {team.focus} • {team.members} members
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Teams;
