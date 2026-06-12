import mongoose from 'mongoose';

const consultationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  clientName: {
    type: String,
    required: true
  },
  clientEmail: {
    type: String
  },
  clientPhone: {
    type: String
  },
  consultationType: {
    type: String,
    enum: ['Astrology', 'Numerology', 'Tarot', 'Palmistry', 'General'],
    default: 'General'
  },
  description: {
    type: String
  },
  notes: {
    type: String
  },
  duration: {
    type: Number // in minutes
  },
  status: {
    type: String,
    enum: ['scheduled', 'in-progress', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  scheduledDate: {
    type: Date
  },
  completedDate: {
    type: Date
  },
  fee: {
    type: Number
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed'],
    default: 'pending'
  },
  recordingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recording'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Consultation', consultationSchema);
