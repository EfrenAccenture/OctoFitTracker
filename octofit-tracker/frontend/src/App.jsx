import { Link, Route, Routes } from 'react-router-dom'
import './App.css'

function HomePage() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <h1 className="display-4 fw-bold mb-3">OctoFit Tracker</h1>
          <p className="lead text-muted mb-4">
            Monitor activity, manage teams, and stay motivated with a modern fitness dashboard.
          </p>
          <div className="d-flex gap-3">
            <Link className="btn btn-primary btn-lg" to="/dashboard">
              Open dashboard
            </Link>
            <a className="btn btn-outline-secondary btn-lg" href="http://localhost:8000/api/health">
              Check API health
            </a>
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
  )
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
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h2 className="h5">Weekly goal</h2>
              <p className="text-muted mb-0">Stay consistent and reach your target.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h2 className="h5">Team activity</h2>
              <p className="text-muted mb-0">Compare streaks and celebrate wins.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body">
              <h2 className="h5">Leaderboard</h2>
              <p className="text-muted mb-0">See who is leading the pack.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  )
}

export default App
