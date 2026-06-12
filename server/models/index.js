import bcryptjs from 'bcryptjs';

// In-memory data store for testing (without MongoDB)
const store = {
  users: [],
  consultations: [],
  recordings: []
};

// User model (in-memory)
export class User {
  constructor(data) {
    this.id = Date.now().toString();
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.phone = data.phone;
    this.specialization = data.specialization || 'General';
    this.createdAt = new Date();
  }

  static async findOne(query) {
    return store.users.find(u => u.email === query.email);
  }

  static async findById(id) {
    return store.users.find(u => u.id === id);
  }

  async save() {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    store.users.push(this);
    return this;
  }

  async comparePassword(candidatePassword) {
    return await bcryptjs.compare(candidatePassword, this.password);
  }

  toJSON() {
    const { password, ...rest } = this;
    return rest;
  }
}

// Consultation model (in-memory)
export class Consultation {
  constructor(data) {
    this.id = Date.now().toString();
    this.userId = data.userId;
    this.clientName = data.clientName;
    this.clientEmail = data.clientEmail;
    this.clientPhone = data.clientPhone;
    this.consultationType = data.consultationType || 'General';
    this.description = data.description;
    this.notes = data.notes;
    this.duration = data.duration;
    this.status = data.status || 'scheduled';
    this.scheduledDate = data.scheduledDate;
    this.completedDate = data.completedDate;
    this.fee = data.fee;
    this.paymentStatus = data.paymentStatus || 'pending';
    this.recordingId = data.recordingId;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static async find(query) {
    return store.consultations.filter(c => {
      if (query.userId) return c.userId === query.userId;
      return true;
    });
  }

  static async findById(id) {
    return store.consultations.find(c => c.id === id);
  }

  static async findByIdAndUpdate(id, data) {
    const index = store.consultations.findIndex(c => c.id === id);
    if (index !== -1) {
      store.consultations[index] = { ...store.consultations[index], ...data, updatedAt: new Date() };
      return store.consultations[index];
    }
    return null;
  }

  static async findByIdAndDelete(id) {
    const index = store.consultations.findIndex(c => c.id === id);
    if (index !== -1) {
      const deleted = store.consultations[index];
      store.consultations.splice(index, 1);
      return deleted;
    }
    return null;
  }

  async save() {
    store.consultations.push(this);
    return this;
  }

  populate(field) {
    // Simple populate for in-memory data
    if (field === 'recordingId' && this.recordingId) {
      this.recordingId = store.recordings.find(r => r.id === this.recordingId);
    }
    return this;
  }
}

// Recording model (in-memory)
export class Recording {
  constructor(data) {
    this.id = Date.now().toString();
    this.consultationId = data.consultationId;
    this.userId = data.userId;
    this.fileName = data.fileName;
    this.filePath = data.filePath;
    this.fileSize = data.fileSize;
    this.duration = data.duration;
    this.mimeType = data.mimeType;
    this.transcript = data.transcript;
    this.transcriptionStatus = data.transcriptionStatus || 'pending';
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  static async find(query) {
    return store.recordings.filter(r => {
      if (query.userId) return r.userId === query.userId;
      return true;
    });
  }

  static async findById(id) {
    return store.recordings.find(r => r.id === id);
  }

  static async findByIdAndUpdate(id, data) {
    const index = store.recordings.findIndex(r => r.id === id);
    if (index !== -1) {
      store.recordings[index] = { ...store.recordings[index], ...data, updatedAt: new Date() };
      return store.recordings[index];
    }
    return null;
  }

  static async findByIdAndDelete(id) {
    const index = store.recordings.findIndex(r => r.id === id);
    if (index !== -1) {
      const deleted = store.recordings[index];
      store.recordings.splice(index, 1);
      return deleted;
    }
    return null;
  }

  async save() {
    store.recordings.push(this);
    return this;
  }

  populate(field) {
    if (field === 'consultationId' && this.consultationId) {
      this.consultationId = store.consultations.find(c => c.id === this.consultationId);
    }
    return this;
  }
}

export default { User, Consultation, Recording };
