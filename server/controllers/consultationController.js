import { Consultation } from '../models/index.js';

export const createConsultation = async (req, res) => {
  try {
    const { clientName, clientEmail, clientPhone, consultationType, description, scheduledDate, fee } = req.body;

    const consultation = new Consultation({
      userId: req.userId,
      clientName,
      clientEmail,
      clientPhone,
      consultationType: consultationType || 'General',
      description,
      scheduledDate,
      fee,
      status: 'scheduled'
    });

    await consultation.save();
    res.status(201).json({ message: 'Consultation created', consultation });
  } catch (error) {
    res.status(500).json({ message: 'Error creating consultation', error: error.message });
  }
};

export const getConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find({ userId: req.userId });
    // Sort by scheduled date descending
    consultations.sort((a, b) => new Date(b.scheduledDate) - new Date(a.scheduledDate));
    res.json(consultations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching consultations', error: error.message });
  }
};

export const getConsultationById = async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.id);
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }
    res.json(consultation);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching consultation', error: error.message });
  }
};

export const updateConsultation = async (req, res) => {
  try {
    const { clientName, clientEmail, clientPhone, consultationType, description, notes, status, fee, paymentStatus } = req.body;

    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      {
        clientName,
        clientEmail,
        clientPhone,
        consultationType,
        description,
        notes,
        status,
        fee,
        paymentStatus,
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }

    res.json({ message: 'Consultation updated', consultation });
  } catch (error) {
    res.status(500).json({ message: 'Error updating consultation', error: error.message });
  }
};

export const deleteConsultation = async (req, res) => {
  try {
    const consultation = await Consultation.findByIdAndDelete(req.params.id);
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }
    res.json({ message: 'Consultation deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting consultation', error: error.message });
  }
};

export const getConsultationStats = async (req, res) => {
  try {
    const consultations = await Consultation.find({ userId: req.userId });
    
    const stats = {
      totalConsultations: consultations.length,
      completedConsultations: consultations.filter(c => c.status === 'completed').length,
      totalFees: consultations
        .filter(c => c.paymentStatus === 'completed')
        .reduce((sum, c) => sum + (c.fee || 0), 0),
      averageDuration: consultations.length > 0 
        ? consultations.reduce((sum, c) => sum + (c.duration || 0), 0) / consultations.length
        : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats', error: error.message });
  }
};
