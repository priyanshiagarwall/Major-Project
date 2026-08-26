import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// 1. Import the Auth Provider
import { AuthProvider } from './contexts/AuthContext';

// 2. Import all your Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import StudentLogin from './pages/StudentLogin';
import AlumniLogin from './pages/AlumniLogin';
import AdminLogin from './pages/AdminLogin';
import StudentDashboard from './pages/StudentDashboard';
import AlumniDashboard from './pages/AlumniDashboard';
import DirectoryPage from './pages/Directory';
import AlumnusProfilePage from './pages/AlumnusDetail';
import AlumniProfile from './pages/AlumniProfile';
import { MentorshipForm } from './pages/Mentorship';
import JobsPage from './pages/JobsPage';
import EventsPage from './pages/EventsPage';
import RegisterPage from './pages/RegisterPage';
import StudentRegisterPage from './pages/StudentRegisterPage';
import AlumniRegisterPage from './pages/AlumniRegisterPage';

// 3. Import Footer component
import { Footer } from './components/Footer';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-900 flex flex-col">
          <Routes>
            {/* Initial Redirect: Go to Landing Page by default */}
            <Route path="/" element={<LandingPage />} />

            {/* Auth Routes */}
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/alumni-login" element={<AlumniLogin />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/register/student" element={<StudentRegisterPage />} />
            <Route path="/register/alumni" element={<AlumniRegisterPage />} />

            {/* Dashboard Routes */}
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/alumni-dashboard" element={<AlumniDashboard />} />
            <Route path="/admin" element={<StudentDashboard />} />

            {/* Core Feature Routes */}
            <Route path="/directory" element={<DirectoryPage />} />
            <Route path="/directory/:id" element={<AlumnusProfilePage />} />
            <Route path="/profile" element={<AlumniProfile />} />
            <Route path="/profile/:id" element={<AlumniProfile />} />
            <Route path="/mentorship" element={<MentorshipForm />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/events" element={<EventsPage />} />

            {/* 404 - If page not found, go to Student Login */}
            <Route path="*" element={<Navigate to="/student-login" />} />
          </Routes>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;