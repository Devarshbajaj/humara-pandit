import { Recording, Consultation } from '../models/index.js';

export const createRecording = async (req, res) => {
  try {
    const { consultationId, fileName, filePath, fileSize, duration, mimeType } = req.body;

    // Check if consultation exists
    const consultation = await Consultation.findById(consultationId);
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    const recording = new Recording({
      consultationId,
      userId: req.userId,
      fileName,
      filePath,
      fileSize,
      duration,
      mimeType,
      transcriptionStatus: 'pending'
    });

    await recording.save();

    // Update consultation with recording
    await Consultation.findByIdAndUpdate(consultationId, { recordingId: recording._id });

    res.status(201).json({ message: 'Recording created', recording });
  } catch (error) {
    res.status(500).json({ message: 'Error creating recording', error: error.message });
  }
};

export const getRecordings = async (req, res) => {
  try {
    const recordings = await Recording.find({ userId: req.userId });
    // Sort by created date descending
    recordings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(recordings);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching recordings', error: error.message });
  }
};

export const getRecordingById = async (req, res) => {
  try {
    const recording = await Recording.findById(req.params.id);
    if (!recording) {
      return res.status(404).json({ message: 'Recording not found' });
    }
    res.json(recording);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching recording', error: error.message });
  }
};

export const updateRecording = async (req, res) => {
  try {
    const { transcript, transcriptionStatus } = req.body;

    const recording = await Recording.findByIdAndUpdate(
      req.params.id,
      {
        transcript,
        transcriptionStatus,
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!recording) {
      return res.status(404).json({ message: 'Recording not found' });
    }

    res.json({ message: 'Recording updated', recording });
  } catch (error) {
    res.status(500).json({ message: 'Error updating recording', error: error.message });
  }
};

export const deleteRecording = async (req, res) => {
  try {
    const recording = await Recording.findByIdAndDelete(req.params.id);
    if (!recording) {
      return res.status(404).json({ message: 'Recording not found' });
    }

    // Remove recording reference from consultation
    await Consultation.findByIdAndUpdate(recording.consultationId, { recordingId: null });

    res.json({ message: 'Recording deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting recording', error: error.message });
  }
};
