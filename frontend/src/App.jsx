import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// 1. Import the Auth Provider
import { AuthProvider } from './contexts/AuthContext';

// 2. Import all your Pages
import LandingPage from './pages/LandingPage';
import StudentLogin from './pages/StudentLogin';
import AlumniLogin from './pages/AlumniLogin';
import AdminLogin from './pages/AdminLogin';
import StudentDashboard from './pages/StudentDashboard';
import AlumniDashboard from './pages/AlumniDashboard';
import DirectoryPage from './pages/Directory';
import AlumnusProfilePage from './pages/AlumnusDetail';
import { MentorshipForm } from './pages/Mentorship';
import JobsPage from './pages/JobsPage';
import EventsPage from './pages/EventsPage';

// Placeholder UI for Login/Register (Replace these with your actual files later)
const Login = () => (
  <div className="flex flex-col items-center justify-center h-screen">
    <h1 className="text-3xl font-bold mb-4">Login Page</h1>
    <p>Please implement your login form here.</p>
  </div>
);

const Register = () => (
  <div className="flex flex-col items-center justify-center h-screen">
    <h1 className="text-3xl font-bold mb-4">Register Page</h1>
    <p>Please implement your registration form here.</p>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-900">
          <Routes>
            {/* Initial Redirect: Go to Landing Page by default */}
            <Route path="/" element={<LandingPage />} />

            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/alumni-login" element={<AlumniLogin />} />
            <Route path="/admin-login" element={<AdminLogin />} />

            {/* Dashboard Routes */}
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/alumni-dashboard" element={<AlumniDashboard />} />

            {/* Core Feature Routes */}
            <Route path="/directory" element={<DirectoryPage />} />
            <Route path="/directory/:id" element={<AlumnusProfilePage />} />
            <Route path="/mentorship" element={<MentorshipForm />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/events" element={<EventsPage />} />

            {/* 404 - If page not found, go to Login */}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;