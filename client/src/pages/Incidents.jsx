
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Search,
  Trash2,
  AlertCircle,
  UserRound,
  FileText,
  CalendarDays,
} from 'lucide-react';
import API from '../services/api';

function Incidents() {
  const navigate = useNavigate();

  const [incidents, setIncidents] = useState([]);
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [editingIncident, setEditingIncident] = useState(null);
  const [notesData, setNotesData] = useState({
    resolutionNotes: '',
    postMortemNotes: '',
  });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    severity: 'Medium',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const fetchIncidents = async () => {
    try {
      const response = await API.get('/incidents');
      setIncidents(response.data.incidents);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load incidents.');
    } finally {
      setLoading(false);
    }
  };

  // Load incidents and team members when the page opens
  useEffect(() => {
    let isMounted = true;

    API.get('/incidents')
      .then((response) => {
        if (isMounted) {
          setIncidents(response.data.incidents);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(
            err.response?.data?.message || 'Failed to load incidents.'
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    API.get('/users')
      .then((response) => {
        if (isMounted) {
          setUsers(response.data.users);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(
            err.response?.data?.message || 'Failed to load team members.'
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await API.post('/incidents', formData);

      setFormData({
        title: '',
        description: '',
        severity: 'Medium',
      });

      setShowForm(false);
      await fetchIncidents();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create incident.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this incident?'
    );

    if (!confirmed) return;

    try {
      await API.delete(`/incidents/${id}`);

      setIncidents((previous) =>
        previous.filter((incident) => incident._id !== id)
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete incident.');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError('');

    try {
      const response = await API.put(`/incidents/${id}`, {
        status: newStatus,
      });

      setIncidents((previous) =>
        previous.map((incident) =>
          incident._id === id
            ? { ...incident, ...response.data.incident }
            : incident
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to update incident status.'
      );
    }
  };

  const handleAssignUser = async (id, userId) => {
    setError('');

    try {
      const response = await API.put(`/incidents/${id}`, {
        assignedTo: userId || null,
      });

      setIncidents((previous) =>
        previous.map((incident) =>
          incident._id === id
            ? { ...incident, ...response.data.incident }
            : incident
        )
      );
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign incident.');
    }
  };

  const handleOpenNotes = (incident) => {
    setEditingIncident(incident._id);

    setNotesData({
      resolutionNotes: incident.resolutionNotes || '',
      postMortemNotes: incident.postMortemNotes || '',
    });
  };

  const handleSaveNotes = async (id) => {
    setError('');
    setSavingNotes(true);

    try {
      const response = await API.put(`/incidents/${id}`, notesData);

      setIncidents((previous) =>
        previous.map((incident) =>
          incident._id === id
            ? { ...incident, ...response.data.incident }
            : incident
        )
      );

      setEditingIncident(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save notes.');
    } finally {
      setSavingNotes(false);
    }
  };

  const filteredIncidents = incidents.filter((incident) => {
    const matchesSearch =
      incident.title.toLowerCase().includes(search.toLowerCase()) ||
      incident.description.toLowerCase().includes(search.toLowerCase());

    const matchesSeverity =
      severityFilter === 'All' || incident.severity === severityFilter;

    const matchesStatus =
      statusFilter === 'All' || incident.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  return (
    <div className="incident-page">
      <header className="incident-page-header">
        <button onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={18} /> Dashboard
        </button>

        <button onClick={() => setShowForm(!showForm)}>
          <Plus size={18} /> Create Incident
        </button>
      </header>

      <h1>Incident Management</h1>
      <p>View, search and manage your cloud incidents.</p>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <div className="incident-form-container">
          <h2>Report New Incident</h2>

          <form onSubmit={handleSubmit}>
            <label>Incident Title</label>
            <input
              type="text"
              name="title"
              placeholder="Example: Server Downtime"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe what happened..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            />

            <label>Severity</label>
            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Incident'}
            </button>
          </form>
        </div>
      )}

      <div className="incident-filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search incidents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
        >
          <option value="All">All Severities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="Investigating">Investigating</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>

      <div className="incident-management-list">
        {loading ? (
          <p>Loading incidents...</p>
        ) : filteredIncidents.length === 0 ? (
          <div className="empty-state">
            <AlertCircle size={40} />
            <h3>No incidents found</h3>
            <p>Try changing your search or filters.</p>
          </div>
        ) : (
          filteredIncidents.map((incident) => (
            <div className="management-incident-card" key={incident._id}>
              <div className="incident-card-content">
                <h3>{incident.title}</h3>
                <p>{incident.description}</p>

                <div className="incident-meta">
                  <span
                    className={`severity-badge severity-${incident.severity.toLowerCase()}`}
                  >
                    {incident.severity}
                  </span>

                  <select
                    className={`status-select status-${incident.status.toLowerCase()}`}
                    value={incident.status}
                    onChange={(e) =>
                      handleStatusChange(incident._id, e.target.value)
                    }
                  >
                    <option value="Open">Open</option>
                    <option value="Investigating">Investigating</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                <div className="incident-details">
                  <p>
                    <UserRound size={15} />
                    <strong>Reported by:</strong>{' '}
                    {incident.createdBy?.name || 'Unknown'}
                  </p>

                  <p>
                    <UserRound size={15} />
                    <strong>Assigned to:</strong>{' '}
                    {incident.assignedTo?.name || 'Unassigned'}
                  </p>

                  <p>
                    <CalendarDays size={15} />
                    <strong>Created:</strong>{' '}
                    {formatDate(incident.createdAt)}
                  </p>

                  <p>
                    <CalendarDays size={15} />
                    <strong>Resolved:</strong>{' '}
                    {formatDate(incident.resolvedAt)}
                  </p>
                </div>

                <div className="assignment-section">
                  <label>
                    <UserRound size={16} />
                    Assign To:
                  </label>

                  <select
                    value={incident.assignedTo?._id || incident.assignedTo || ''}
                    onChange={(e) =>
                      handleAssignUser(incident._id, e.target.value)
                    }
                  >
                    <option value="">Unassigned</option>

                    {users.map((user) => (
                      <option key={user._id} value={user._id}>
                        {user.name} ({user.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="notes-section">
                  <button
                    className="notes-toggle-btn"
                    onClick={() => handleOpenNotes(incident)}
                  >
                    <FileText size={16} />
                    {editingIncident === incident._id
                      ? 'Editing Notes'
                      : 'View / Edit Notes'}
                  </button>

                  {editingIncident === incident._id && (
                    <div className="notes-editor">
                      <label>Resolution Notes</label>
                      <textarea
                        rows="3"
                        placeholder="Describe how the incident was resolved..."
                        value={notesData.resolutionNotes}
                        onChange={(e) =>
                          setNotesData({
                            ...notesData,
                            resolutionNotes: e.target.value,
                          })
                        }
                      />

                      <label>Post-Mortem Notes</label>
                      <textarea
                        rows="3"
                        placeholder="Explain the root cause and lessons learned..."
                        value={notesData.postMortemNotes}
                        onChange={(e) =>
                          setNotesData({
                            ...notesData,
                            postMortemNotes: e.target.value,
                          })
                        }
                      />

                      <button
                        type="button"
                        onClick={() => handleSaveNotes(incident._id)}
                        disabled={savingNotes}
                      >
                        {savingNotes ? 'Saving...' : 'Save Notes'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setEditingIncident(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  )}

                  {(incident.resolutionNotes || incident.postMortemNotes) && (
                    <div className="saved-notes">
                      {incident.resolutionNotes && (
                        <p>
                          <strong>Resolution Notes:</strong>{' '}
                          {incident.resolutionNotes}
                        </p>
                      )}

                      {incident.postMortemNotes && (
                        <p>
                          <strong>Post-Mortem Notes:</strong>{' '}
                          {incident.postMortemNotes}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                className="delete-incident-btn"
                onClick={() => handleDelete(incident._id)}
                title="Delete incident"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Incidents;
