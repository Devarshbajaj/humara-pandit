# Consultation Recording Manager

> A complete full-stack application for managing consultations and recordings

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Setup (Windows)
```bash
setup.bat
```

### Setup (Mac/Linux)
```bash
chmod +x setup.sh
./setup.sh
```

### Manual Setup
```bash
# Backend
cd server
npm install
npm run dev

# Frontend (in new terminal)
cd client
npm install
npm start
```

## 📁 Project Structure

```
hamara-pandit/
├── server/                 # Node.js/Express backend
├── client/                 # React frontend
├── README.md              # Full documentation
├── PROJECT_NOTES.md       # Technical details
├── AI_USAGE.md           # AI assistance disclosure
└── setup.bat/setup.sh    # Quick start scripts
```

## ✨ Features

- 🔐 User Authentication (Signup/Login)
- 📞 Consultation Management (CRUD)
- 🎙️ Recording Attachment & Management
- 📊 Dashboard with Statistics
- 📱 Responsive Mobile Design
- 🔍 Filter & Search Consultations
- 💾 MongoDB Persistence

## 🛠️ Tech Stack

**Frontend**: React, React Router, Axios, CSS3
**Backend**: Node.js, Express, MongoDB, JWT, Bcrypt

## 📖 Documentation

- See [README.md](README.md) for full documentation
- See [PROJECT_NOTES.md](PROJECT_NOTES.md) for technical details
- See [AI_USAGE.md](AI_USAGE.md) for AI assistance information

## 🔐 Environment Variables

Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/consultation-recording-manager
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

## 🚀 Running the Application

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm start
```

## 📱 Access Points

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

## 📝 Default Test User

You can create a test account during signup with any email/password combination.

## 📦 Deployment

Ready for deployment on:
- Heroku
- DigitalOcean
- AWS
- Vercel (frontend)

See README.md for detailed deployment instructions.

## ⚙️ API Endpoints

### Authentication
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile

### Consultations
- `GET /api/consultations` - List all
- `POST /api/consultations` - Create
- `GET /api/consultations/:id` - Get one
- `PUT /api/consultations/:id` - Update
- `DELETE /api/consultations/:id` - Delete

### Recordings
- `GET /api/recordings` - List all
- `POST /api/recordings` - Create
- `GET /api/recordings/:id` - Get one
- `PUT /api/recordings/:id` - Update
- `DELETE /api/recordings/:id` - Delete

## 📄 License

MIT License

## 🤝 Contributing

This project is part of a technical challenge. For questions or issues, please create a GitHub issue.

---

**Version**: 1.0.0  
**Created**: June 2026
