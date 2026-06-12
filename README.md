# Consultation Recording Manager

A full-stack web application for managing consultations with integrated recording capabilities. Built with React, Node.js/Express, and MongoDB.

## Features

- **User Authentication**: Secure signup and login system with JWT tokens
- **Consultation Management**: Create, read, update, and delete consultations
- **Client Management**: Track client details, contact information, and consultation history
- **Recording Management**: Attach and manage audio recordings for each consultation
- **Dashboard**: View all consultations with filtering by status
- **Statistics**: Track total consultations, completed sessions, and total fees
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

### Frontend
- React 18.2.0
- React Router v6 for navigation
- Axios for API calls
- CSS3 for styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt.js for password hashing

## Project Structure

```
consultation-recording-manager/
├── server/                    # Backend server
│   ├── models/               # MongoDB schemas
│   │   ├── User.js
│   │   ├── Consultation.js
│   │   └── Recording.js
│   ├── controllers/          # Business logic
│   │   ├── authController.js
│   │   ├── consultationController.js
│   │   └── recordingController.js
│   ├── routes/              # API endpoints
│   │   ├── authRoutes.js
│   │   ├── consultationRoutes.js
│   │   └── recordingRoutes.js
│   ├── middleware/          # Custom middleware
│   │   └── auth.js
│   ├── server.js           # Entry point
│   ├── package.json
│   └── .env.example
│
├── client/                   # Frontend React app
│   ├── public/              # Static files
│   │   └── index.html
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── PrivateRoute.js
│   │   │   ├── Navbar.js
│   │   │   ├── ConsultationForm.js
│   │   │   └── RecordingForm.js
│   │   ├── pages/          # Page components
│   │   │   ├── LoginPage.js
│   │   │   ├── SignupPage.js
│   │   │   ├── Dashboard.js
│   │   │   └── ConsultationDetail.js
│   │   ├── services/       # API services
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/consultation-recording-manager
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

5. Start the server:
```bash
npm run dev
# or
npm start
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Update API base URL in `src/services/api.js` if needed

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user account
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)

### Consultations
- `GET /api/consultations` - Get all consultations (protected)
- `POST /api/consultations` - Create new consultation (protected)
- `GET /api/consultations/:id` - Get consultation by ID (protected)
- `PUT /api/consultations/:id` - Update consultation (protected)
- `DELETE /api/consultations/:id` - Delete consultation (protected)
- `GET /api/consultations/stats` - Get consultation statistics (protected)

### Recordings
- `GET /api/recordings` - Get all recordings (protected)
- `POST /api/recordings` - Create new recording (protected)
- `GET /api/recordings/:id` - Get recording by ID (protected)
- `PUT /api/recordings/:id` - Update recording (protected)
- `DELETE /api/recordings/:id` - Delete recording (protected)

## Usage

1. **Sign Up**: Create a new account with email, password, and specialization
2. **Log In**: Access your dashboard with your credentials
3. **Create Consultation**: Click "New Consultation" and fill in client details
4. **Add Recording**: Attach audio recordings to consultations
5. **Track Stats**: View your consultation statistics on the dashboard
6. **Manage Data**: Edit, delete, or view details of any consultation

## Key Decisions & Architecture

### Authentication
- JWT tokens stored in localStorage for client-side authentication
- Tokens included in all protected API requests via Authorization header
- Passwords hashed using bcryptjs before storage

### Database Design
- **User Model**: Stores consultant information and specialization
- **Consultation Model**: Stores client info, consultation details, and references to recordings
- **Recording Model**: Stores audio file metadata and transcription status

### State Management
- React hooks (useState, useEffect) for component state
- Context could be added for global state management in production

### Error Handling
- Try-catch blocks in controllers
- User-friendly error messages displayed in UI
- Validation at both frontend and backend levels

## Future Improvements

1. **Audio Recording**: Implement actual audio file upload and playback
2. **Transcription Service**: Integrate speech-to-text API for auto-transcription
3. **Payment Integration**: Add payment processing for consultation fees
4. **Email Notifications**: Send appointment reminders via email
5. **Advanced Search**: Implement full-text search across consultations
6. **Export Reports**: Generate PDF/Excel reports of consultations
7. **Appointment Scheduling**: Calendar integration for appointment management
8. **Role-Based Access**: Add admin features for multi-user management
9. **Real-time Updates**: WebSocket integration for live notifications
10. **File Storage**: Cloud storage integration (AWS S3, Google Cloud Storage)

## Deployment

### Heroku Deployment
1. Create Heroku account and install CLI
2. Add Procfile to server directory:
```
web: node server.js
```
3. Deploy using Heroku CLI

### Production Checklist
- [ ] Change JWT_SECRET to strong random string
- [ ] Update MongoDB_URI to production database
- [ ] Enable HTTPS
- [ ] Set NODE_ENV to production
- [ ] Configure CORS for production domain
- [ ] Add rate limiting
- [ ] Implement logging and monitoring
- [ ] Set up backup strategy for MongoDB

## Technologies Used

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Authentication**: JWT, Bcrypt.js
- **Styling**: CSS3
- **Development**: Nodemon (for backend hot-reload)

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.

---

**Created**: June 2026
**Version**: 1.0.0
