import React, { useState } from 'react';
import { consultationAPI } from '../services/api';

const ConsultationForm = ({ onSuccess, onCancel, consultation = null }) => {
  const [formData, setFormData] = useState(
    consultation || {
      clientName: '',
      clientEmail: '',
      clientPhone: '',
      consultationType: 'General',
      description: '',
      fee: '',
      scheduledDate: ''
    }
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (consultation?._id) {
        await consultationAPI.update(consultation._id, formData);
      } else {
        await consultationAPI.create(formData);
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving consultation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>{consultation ? 'Edit Consultation' : 'New Consultation'}</h2>
      
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>Client Name *</label>
        <input
          type="text"
          name="clientName"
          value={formData.clientName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Client Email</label>
        <input
          type="email"
          name="clientEmail"
          value={formData.clientEmail}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Client Phone</label>
        <input
          type="tel"
          name="clientPhone"
          value={formData.clientPhone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Consultation Type</label>
        <select name="consultationType" value={formData.consultationType} onChange={handleChange}>
          <option value="Astrology">Astrology</option>
          <option value="Numerology">Numerology</option>
          <option value="Tarot">Tarot</option>
          <option value="Palmistry">Palmistry</option>
          <option value="General">General</option>
        </select>
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
        />
      </div>

      <div className="form-group">
        <label>Fee ($)</label>
        <input
          type="number"
          name="fee"
          value={formData.fee}
          onChange={handleChange}
          step="0.01"
        />
      </div>

      <div className="form-group">
        <label>Scheduled Date & Time</label>
        <input
          type="datetime-local"
          name="scheduledDate"
          value={formData.scheduledDate}
          onChange={handleChange}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Saving...' : 'Save Consultation'}
        </button>
        <button type="button" className="btn btn-danger" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default ConsultationForm;
