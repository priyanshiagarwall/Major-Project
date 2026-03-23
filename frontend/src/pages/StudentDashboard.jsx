import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Calendar, HeartHandshake, Building2, MessageSquare, User } from 'lucide-react';

export default function StudentDashboard() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8fafc' }}>
      {/* Single Navbar */}
      <header style={{ backgroundColor: '#0f172a' }} className="text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Building2 className="text-white" size={24} />
            <div>
              <h1 className="text-xl font-bold text-white">AlumniLink</h1>
              <p className="text-xs text-gray-400">Student Portal</p>
            </div>
          </div>
          <nav className="flex gap-6">
            <Link 
              to="/directory" 
              className="text-white hover:text-blue-300 transition-colors font-medium"
            >
              Directory
            </Link>
            <Link 
              to="/events" 
              className="text-white hover:text-blue-300 transition-colors font-medium"
            >
              Events
            </Link>
            <Link 
              to="/mentorship" 
              className="text-white hover:text-blue-300 transition-colors font-medium"
            >
              Mentorship
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        {/* Hero Welcome Banner */}
        <div 
          className="rounded-2xl shadow-sm p-8 mb-8"
          style={{ backgroundColor: '#0f172a' }}
        >
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Welcome back, Student!
              </h2>
              <p className="text-gray-400 text-lg">
                Here's what's happening with your alumni network today.
              </p>
            </div>
            <div className="flex gap-4">
              <button
                className="px-6 py-2 rounded-lg border border-white text-white hover:bg-white hover:text-gray-900 transition-colors font-medium"
              >
                <MessageSquare className="inline-block mr-2" size={16} />
                Messages
              </button>
              <button
                className="px-6 py-2 rounded-lg font-medium text-white transition-colors"
                style={{ backgroundColor: '#2563eb' }}
              >
                <User className="inline-block mr-2" size={16} />
                My Profile
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Find Alumni */}
            <div 
              className="rounded-2xl shadow-sm p-6 hover:shadow-md transition-all"
              style={{ backgroundColor: '#eff6ff' }}
            >
              <Users className="mb-4 text-blue-600" size={32} />
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Find Alumni</h3>
              <p className="text-gray-600 mb-4">
                Connect with graduates in your field
              </p>
              <Link 
                to="/directory" 
                className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
              >
                Browse Directory →
              </Link>
            </div>

            {/* Card 2: Upcoming Events */}
            <div 
              className="rounded-2xl shadow-sm p-6 hover:shadow-md transition-all"
              style={{ backgroundColor: '#f5f3ff' }}
            >
              <Calendar className="mb-4 text-purple-600" size={32} />
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Upcoming Events</h3>
              <p className="text-gray-600 mb-4">
                Join upcoming alumni and student events
              </p>
              <Link 
                to="/events" 
                className="text-purple-600 hover:text-purple-700 font-medium inline-flex items-center"
              >
                View Events →
              </Link>
            </div>

            {/* Card 3: Find a Mentor */}
            <div 
              className="rounded-2xl shadow-sm p-6 hover:shadow-md transition-all"
              style={{ backgroundColor: '#fffaf0' }}
            >
              <HeartHandshake className="mb-4 text-orange-600" size={32} />
              <h3 className="font-bold text-gray-900 mb-2 text-lg">Find a Mentor</h3>
              <p className="text-gray-600 mb-4">
                Get guidance from experienced alumni
              </p>
              <Link 
                to="/mentorship" 
                className="text-orange-600 hover:text-orange-700 font-medium inline-flex items-center"
              >
                Find a Mentor →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}