import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { consultationAPI, recordingAPI } from '../services/api';

const ConsultationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [consultation, setConsultation] = useState(null);
  const [recording, setRecording] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    fetchConsultation();
  }, [id]);

  const fetchConsultation = async () => {
    try {
      setLoading(true);
      const response = await consultationAPI.getById(id);
      setConsultation(response.data);
      setFormData(response.data);

      if (response.data.recordingId) {
        try {
          const recordingRes = await recordingAPI.getById(response.data.recordingId);
          setRecording(recordingRes.data);
        } catch (err) {
          console.log('Error loading recording');
        }
      }
    } catch (err) {
      setError('Error loading consultation');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    try {
      await consultationAPI.update(id, formData);
      setConsultation(formData);
      setEditMode(false);
    } catch (err) {
      setError('Error saving changes');
    }
  };

  const handleDeleteRecording = async () => {
    if (window.confirm('Delete this recording?')) {
      try {
        await recordingAPI.delete(recording._id);
        setRecording(null);
        fetchConsultation();
      } catch (err) {
        setError('Error deleting recording');
      }
    }
  };

  if (loading) {
    return <div className="container loading">Loading...</div>;
  }

  if (!consultation) {
    return <div className="container error-message">Consultation not found</div>;
  }

  return (
    <div className="container">
      {error && <div className="error-message">{error}</div>}

      <button className="btn" onClick={() => navigate('/dashboard')} style={{ marginBottom: '20px' }}>
        ← Back to Dashboard
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>Consultation Details</h2>
            <button
              className="btn"
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {editMode ? (
            <form>
              <div className="form-group">
                <label>Client Name</label>
                <input
                  type="text"
                  name="clientName"
                  value={formData.clientName || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Client Email</label>
                <input
                  type="email"
                  name="clientEmail"
                  value={formData.clientEmail || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Client Phone</label>
                <input
                  type="tel"
                  name="clientPhone"
                  value={formData.clientPhone || ''}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select name="status" value={formData.status || ''} onChange={handleChange}>
                  <option value="scheduled">Scheduled</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <div className="form-group">
                <label>Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes || ''}
                  onChange={handleChange}
                  rows="4"
                />
              </div>

              <button type="button" className="btn btn-success" onClick={handleSave}>
                Save Changes
              </button>
            </form>
          ) : (
            <div>
              <p><strong>Client Name:</strong> {consultation.clientName}</p>
              <p><strong>Email:</strong> {consultation.clientEmail || 'N/A'}</p>
              <p><strong>Phone:</strong> {consultation.clientPhone || 'N/A'}</p>
              <p><strong>Type:</strong> {consultation.consultationType}</p>
              <p><strong>Status:</strong> <span className={`status ${consultation.status}`}>{consultation.status}</span></p>
              <p><strong>Fee:</strong> ${consultation.fee || '0'}</p>
              <p><strong>Scheduled Date:</strong> {new Date(consultation.scheduledDate).toLocaleString()}</p>
              <p><strong>Description:</strong> {consultation.description || 'N/A'}</p>
              <p><strong>Notes:</strong> {consultation.notes || 'No notes'}</p>
            </div>
          )}
        </div>

        <div>
          <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h2>Recording Information</h2>
            {recording ? (
              <div>
                <p><strong>File Name:</strong> {recording.fileName}</p>
                <p><strong>File Size:</strong> {(recording.fileSize / 1024).toFixed(2)} KB</p>
                <p><strong>Duration:</strong> {recording.duration ? `${recording.duration} seconds` : 'N/A'}</p>
                <p><strong>MIME Type:</strong> {recording.mimeType}</p>
                <p><strong>Status:</strong> {recording.transcriptionStatus}</p>
                {recording.transcript && (
                  <div>
                    <p><strong>Transcript:</strong></p>
                    <div style={{ background: '#f5f5f5', padding: '10px', borderRadius: '4px', maxHeight: '200px', overflow: 'auto' }}>
                      {recording.transcript}
                    </div>
                  </div>
                )}
                <button className="btn btn-danger" onClick={handleDeleteRecording} style={{ marginTop: '15px' }}>
                  Delete Recording
                </button>
              </div>
            ) : (
              <p style={{ color: '#7f8c8d' }}>No recording attached yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationDetail;
