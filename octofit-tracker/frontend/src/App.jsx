import { Link, NavLink, Route, Routes } from 'react-router-dom';
import Activities from './components/Activities.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Teams from './components/Teams.jsx';
import Users from './components/Users.jsx';
import Workouts from './components/Workouts.jsx';
import { getApiBaseUrl } from './utils/api.js';
import './App.css';

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <h1 className="display-4 fw-bold mb-3">OctoFit Tracker</h1>
          <p className="lead text-muted mb-4">
            Monitor activity, manage teams, and stay motivated with a modern fitness dashboard.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link className="btn btn-primary btn-lg" to="/dashboard">
              Open dashboard
            </Link>
            <a className="btn btn-outline-secondary btn-lg" href={`${getApiBaseUrl()}/api/health`}>
              Check API health
            </a>
          </div>
          <div className="alert alert-info mt-4" role="alert">
            Define <strong>VITE_CODESPACE_NAME</strong> in <strong>.env.local</strong> for Codespaces URLs. If it is not set, the app falls back to localhost.
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">What you can do</h2>
              <ul className="list-group list-group-flush">
                <li className="list-group-item px-0">Track workouts and activities</li>
                <li className="list-group-item px-0">Join teams and compare progress</li>
                <li className="list-group-item px-0">Stay on top of your goals</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 mb-1">Dashboard</h1>
          <p className="text-muted mb-0">Your fitness hub is ready for the next milestone.</p>
        </div>
        <Link className="btn btn-outline-primary" to="/">
          Back home
        </Link>
      </div>

      <nav className="nav nav-pills flex-wrap gap-2 mb-4">
        <NavLink className="nav-link" to="/dashboard/users">Users</NavLink>
        <NavLink className="nav-link" to="/dashboard/teams">Teams</NavLink>
        <NavLink className="nav-link" to="/dashboard/activities">Activities</NavLink>
        <NavLink className="nav-link" to="/dashboard/leaderboard">Leaderboard</NavLink>
        <NavLink className="nav-link" to="/dashboard/workouts">Workouts</NavLink>
      </nav>

      <Routes>
        <Route path="/dashboard" element={<Users />} />
        <Route path="/dashboard/users" element={<Users />} />
        <Route path="/dashboard/teams" element={<Teams />} />
        <Route path="/dashboard/activities" element={<Activities />} />
        <Route path="/dashboard/leaderboard" element={<Leaderboard />} />
        <Route path="/dashboard/workouts" element={<Workouts />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard/*" element={<DashboardPage />} />
      </Routes>
    </div>
  );
}

export default App;
