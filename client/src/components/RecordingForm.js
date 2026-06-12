import React, { useState } from 'react';
import { recordingAPI } from '../services/api';

const RecordingForm = ({ consultationId, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    fileName: '',
    fileSize: '',
    duration: '',
    mimeType: 'audio/mp3'
  });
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
      await recordingAPI.create({
        consultationId,
        ...formData,
        filePath: `recordings/${formData.fileName}`
      });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating recording');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Add Recording</h2>
      
      {error && <div className="error-message">{error}</div>}

      <div className="form-group">
        <label>File Name *</label>
        <input
          type="text"
          name="fileName"
          value={formData.fileName}
          onChange={handleChange}
          placeholder="e.g., consultation_001.mp3"
          required
        />
      </div>

      <div className="form-group">
        <label>File Size (bytes)</label>
        <input
          type="number"
          name="fileSize"
          value={formData.fileSize}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Duration (seconds)</label>
        <input
          type="number"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>MIME Type</label>
        <select name="mimeType" value={formData.mimeType} onChange={handleChange}>
          <option value="audio/mp3">audio/mp3</option>
          <option value="audio/wav">audio/wav</option>
          <option value="audio/ogg">audio/ogg</option>
          <option value="audio/m4a">audio/m4a</option>
        </select>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Saving...' : 'Add Recording'}
        </button>
        <button type="button" className="btn btn-danger" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default RecordingForm;
