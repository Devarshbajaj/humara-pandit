import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { consultationAPI, recordingAPI } from '../services/api';
import ConsultationForm from '../components/ConsultationForm';
import RecordingForm from '../components/RecordingForm';

const Dashboard = () => {
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [showRecordingForm, setShowRecordingForm] = useState(false);
  const [selectedConsultation, setSelectedConsultation] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [editingConsultation, setEditingConsultation] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [consultRes, statsRes] = await Promise.all([
        consultationAPI.getAll(),
        consultationAPI.getStats()
      ]);
      setConsultations(consultRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError('Error loading data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateConsultation = () => {
    setEditingConsultation(null);
    setShowForm(true);
  };

  const handleEditConsultation = (consultation) => {
    setEditingConsultation(consultation);
    setShowForm(true);
  };

  const handleDeleteConsultation = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await consultationAPI.delete(id);
        fetchData();
      } catch (err) {
        setError('Error deleting consultation');
      }
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    setEditingConsultation(null);
    fetchData();
  };

  const handleAddRecording = (consultation) => {
    setSelectedConsultation(consultation);
    setShowRecordingForm(true);
  };

  const handleRecordingSuccess = () => {
    setShowRecordingForm(false);
    setSelectedConsultation(null);
    fetchData();
  };

  const getFilteredConsultations = () => {
    if (activeTab === 'all') return consultations;
    return consultations.filter(c => c.status === activeTab);
  };

  const filteredConsultations = getFilteredConsultations();

  if (loading) {
    return <div className="container loading">Loading consultations...</div>;
  }

  return (
    <div className="container">
      {error && <div className="error-message">{error}</div>}

      <div className="dashboard">
        <div className="dashboard-sidebar">
          <div className="sidebar-section">
            <h3>Quick Stats</h3>
            {stats && (
              <div className="stats">
                <div className="stat-card">
                  <h3>Total</h3>
                  <div className="value">{stats.totalConsultations}</div>
                </div>
                <div className="stat-card">
                  <h3>Completed</h3>
                  <div className="value">{stats.completedConsultations}</div>
                </div>
              </div>
            )}
          </div>

          <div className="sidebar-section">
            <h3>Actions</h3>
            <button className="btn sidebar-btn" onClick={handleCreateConsultation}>
              + New Consultation
            </button>
          </div>

          <div className="sidebar-section">
            <h3>Filter</h3>
            <button
              className={`btn sidebar-btn ${activeTab === 'all' ? 'btn-success' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All
            </button>
            <button
              className={`btn sidebar-btn ${activeTab === 'scheduled' ? 'btn-success' : ''}`}
              onClick={() => setActiveTab('scheduled')}
            >
              Scheduled
            </button>
            <button
              className={`btn sidebar-btn ${activeTab === 'in-progress' ? 'btn-success' : ''}`}
              onClick={() => setActiveTab('in-progress')}
            >
              In Progress
            </button>
            <button
              className={`btn sidebar-btn ${activeTab === 'completed' ? 'btn-success' : ''}`}
              onClick={() => setActiveTab('completed')}
            >
              Completed
            </button>
          </div>
        </div>

        <div className="dashboard-main">
          <h2>My Consultations ({filteredConsultations.length})</h2>

          {filteredConsultations.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '40px' }}>
              No consultations found. Create one to get started!
            </p>
          ) : (
            <div className="consultations-list">
              {filteredConsultations.map((consultation) => (
                <div key={consultation._id} className="consultation-card">
                  <h3>{consultation.clientName}</h3>
                  <p><strong>Type:</strong> {consultation.consultationType}</p>
                  <p><strong>Email:</strong> {consultation.clientEmail || 'N/A'}</p>
                  <p><strong>Phone:</strong> {consultation.clientPhone || 'N/A'}</p>
                  <p><strong>Fee:</strong> ${consultation.fee || '0'}</p>
                  <p><strong>Date:</strong> {new Date(consultation.scheduledDate).toLocaleDateString()}</p>
                  <span className={`status ${consultation.status}`}>
                    {consultation.status}
                  </span>

                  <div style={{ marginTop: '15px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      className="btn"
                      style={{ fontSize: '12px', padding: '6px 10px' }}
                      onClick={() => navigate(`/consultation/${consultation._id}`)}
                    >
                      View
                    </button>
                    <button
                      className="btn"
                      style={{ fontSize: '12px', padding: '6px 10px' }}
                      onClick={() => handleEditConsultation(consultation)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-success"
                      style={{ fontSize: '12px', padding: '6px 10px' }}
                      onClick={() => handleAddRecording(consultation)}
                    >
                      +Recording
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ fontSize: '12px', padding: '6px 10px' }}
                      onClick={() => handleDeleteConsultation(consultation._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <div className="modal open">
          <div className="modal-content">
            <ConsultationForm
              consultation={editingConsultation}
              onSuccess={handleFormSuccess}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {showRecordingForm && selectedConsultation && (
        <div className="modal open">
          <div className="modal-content">
            <RecordingForm
              consultationId={selectedConsultation._id}
              onSuccess={handleRecordingSuccess}
              onCancel={() => setShowRecordingForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
