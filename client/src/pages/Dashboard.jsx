
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  AlertCircle,
  Clock,
  CheckCircle,
  Activity,
  LogOut,
  Plus,
  Search,
  Bell,
  CalendarDays,
  UserRound,
  ArrowRight,
} from 'lucide-react';

import API from '../services/api';
import { useAuth } from '../context/useAuth';

function Dashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const response = await API.get('/incidents');
        setIncidents(response.data.incidents);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load incidents.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchIncidents();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const stats = [
    {
      title: 'Total Incidents',
      value: incidents.length,
      icon: AlertCircle,
      color: 'blue',
    },
    {
      title: 'Open Incidents',
      value: incidents.filter((item) => item.status === 'Open').length,
      icon: Clock,
      color: 'orange',
    },
    {
      title: 'Investigating',
      value: incidents.filter((item) => item.status === 'Investigating').length,
      icon: Activity,
      color: 'purple',
    },
    {
      title: 'Resolved',
      value: incidents.filter((item) => item.status === 'Resolved').length,
      icon: CheckCircle,
      color: 'green',
    },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2 className="brand">IncidentTracker</h2>

        <p className="menu-heading">MENU</p>

        <div className="sidebar-link active">
          <LayoutDashboard size={20} />
          Dashboard
        </div>

        <div
          className="sidebar-link"
          onClick={() => navigate('/incidents')}
        >
          <AlertCircle size={20} />
          Incidents
        </div>

        <div className="sidebar-bottom">
          <p>{user?.name}</p>
          <small>{user?.email}</small>

          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Monitor and manage your cloud incidents.</p>
          </div>

          <div className="header-actions">
            <Search
              size={21}
              onClick={() => navigate('/incidents')}
              style={{ cursor: 'pointer' }}
            />
            <Bell size={21} />
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <h2>Welcome back, {user?.name}!</h2>
            <p>Here's what's happening with your incidents today.</p>
          </div>

          <button
            className="create-btn"
            onClick={() => navigate('/incidents')}
          >
            <Plus size={18} />
            Create Incident
          </button>
        </section>

        <section className="stats-grid">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div className="stat-card" key={item.title}>
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={24} />
                </div>

                <div>
                  <p>{item.title}</p>
                  <h2>{loading ? '...' : item.value}</h2>
                </div>
              </div>
            );
          })}
        </section>

        <section className="incidents-section">
          <div className="section-header">
            <div>
              <h2>Recent Incidents</h2>
              <p>View and track your latest incidents.</p>
            </div>

            <button
              className="view-all-btn"
              onClick={() => navigate('/incidents')}
            >
              View All <ArrowRight size={17} />
            </button>
          </div>

          {loading ? (
            <p>Loading incidents...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : incidents.length === 0 ? (
            <div className="empty-state">
              <AlertCircle size={42} />
              <h3>No incidents yet</h3>
              <p>Your reported incidents will appear here.</p>
            </div>
          ) : (
            <div className="incidents-list">
              {incidents.slice(0, 5).map((incident) => (
                <div className="incident-item" key={incident._id}>
                  <div className="recent-incident-content">
                    <h3>{incident.title}</h3>

                    <p>{incident.description}</p>

                    <div className="incident-meta">
                      <span
                        className={`severity-badge severity-${incident.severity.toLowerCase()}`}
                      >
                        {incident.severity}
                      </span>

                      <span
                        className={`status-badge status-${incident.status.toLowerCase()}`}
                      >
                        {incident.status}
                      </span>
                    </div>

                    <div className="recent-incident-details">
                      <span>
                        <UserRound size={14} />
                        {incident.assignedTo?.name || 'Unassigned'}
                      </span>

                      <span>
                        <CalendarDays size={14} />
                        {formatDate(incident.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
