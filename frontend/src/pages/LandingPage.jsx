import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Users, Shield, Search, UserCheck, Briefcase } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleStudentLogin = () => navigate('/student-login');
  const handleAlumniLogin = () => navigate('/alumni-login');
  const handleAdminLogin = () => navigate('/admin-login');

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-green-400" />
            <span className="text-2xl font-bold text-white">AlumniLink</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-green-400 text-lg font-semibold mb-4">
            Stay Connected. Grow Together. Give Back.
          </p>
          <p className="text-gray-300 text-sm mb-6">
            University Alumni Network
          </p>
          <h1 className="text-5xl font-bold mb-6">
            Welcome to Your <span className="text-green-400">Alumni Network</span>
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
            Join our vibrant alumni community. Connect with fellow graduates, mentor students,
            discover opportunities, and contribute to your alma mater's legacy.
          </p>
        </div>
      </section>

      {/* Login Options Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Student Login Card */}
          <div className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
                <Users className="h-8 w-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Login as Student</h3>
            <p className="text-gray-300 mb-6">
              Access mentorship opportunities, job postings, and connect with alumni
            </p>
            <button
              onClick={handleStudentLogin}
              className="bg-green-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors duration-300 flex items-center mx-auto"
            >
              Login
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Alumni Login Card */}
          <div className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
                <GraduationCap className="h-8 w-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Login as Alumni</h3>
            <p className="text-gray-300 mb-6">
              Manage your profile, post opportunities, and mentor the next generation
            </p>
            <button
              onClick={handleAlumniLogin}
              className="bg-green-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors duration-300 flex items-center mx-auto"
            >
              Login
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Admin Login Card */}
          <div className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
                <Shield className="h-8 w-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Login as Admin</h3>
            <p className="text-gray-300 mb-6">
              Manage the platform, approve registrations, and oversee community activities
            </p>
            <button
              onClick={handleAdminLogin}
              className="bg-green-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors duration-300 flex items-center mx-auto"
            >
              Login
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Explore Platform Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Explore Our Platform</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Find Alumni Card */}
          <div className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
                <Search className="h-8 w-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Find Alumni</h3>
            <p className="text-gray-300">
              Search and connect with alumni from various batches and departments
            </p>
          </div>

          {/* Mentorship Card */}
          <div className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
                <UserCheck className="h-8 w-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Mentorship</h3>
            <p className="text-gray-300">
              Get guidance from experienced alumni or mentor current students
            </p>
          </div>

          {/* Opportunities Card */}
          <div className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-750 transition-colors duration-300">
            <div className="flex justify-center mb-6">
              <div className="bg-green-400 bg-opacity-20 p-4 rounded-full">
                <Briefcase className="h-8 w-8 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-4">Opportunities</h3>
            <p className="text-gray-300">
              Discover job openings, internships, and career development resources
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
