import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, ExternalLink, User, Loader2 } from 'lucide-react';

export default function DirectoryPage() {
  const [alumni, setAlumni] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get('http://localhost:4000/api/alumni');
        setAlumni(response.data);
      } catch (err) {
        console.error('Error fetching alumni:', err);
        setError('Failed to load alumni directory. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchAlumni();
  }, []);

  // Enhanced search functionality - search by name, company, role, or skills
  const filtered = alumni.filter(alumnus => {
    const searchLower = search.toLowerCase();
    return (
      alumnus.name.toLowerCase().includes(searchLower) ||
      alumnus.company?.toLowerCase().includes(searchLower) ||
      alumnus.role?.toLowerCase().includes(searchLower) ||
      alumnus.skills?.some(skill => skill.toLowerCase().includes(searchLower))
    );
  });

  const getProfileImage = (profileImage, name) => {
    if (profileImage) {
      return profileImage;
    }
    // Generate avatar placeholder using UI Avatars or similar service
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&size=128`;
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="animate-spin h-8 w-8 text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading alumni directory...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="text-red-600 mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8fafc' }}>
      {/* Header with Navy Background */}
      <header style={{ backgroundColor: '#0f172a' }} className="text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-center">Alumni Directory</h1>
          <p className="text-center text-gray-300 mt-2">Connect with our successful graduates</p>
        </div>
      </header>

      {/* Main Content with White Background */}
      <main className="max-w-7xl mx-auto p-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="max-w-2xl mx-auto relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search alumni by name, company, role, or skills..."
              className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center">
          <p className="text-gray-600">
            {filtered.length === 0
              ? 'No alumni found'
              : `Found ${filtered.length} ${filtered.length === 1 ? 'alumnus' : 'alumni'}`
            }
          </p>
        </div>

        {/* Alumni Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Alumni Found</h3>
            <p className="text-gray-600 mb-6">
              {search
                ? `No alumni match "${search}". Try adjusting your search terms.`
                : 'No alumni are currently registered in the directory.'
              }
            </p>
            {search && (
              <button
                onClick={() => setSearch('')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((alumnus) => (
              <div
                key={alumnus._id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 border border-gray-200 hover:border-blue-300 group"
              >
                {/* Profile Image */}
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <img
                      src={getProfileImage(alumnus.profileImage, alumnus.name)}
                      alt={alumnus.name}
                      className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 group-hover:border-blue-400 transition-colors"
                    />
                    {!alumnus.profileImage && (
                      <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-full">
                        <span className="text-xl font-semibold text-gray-600">
                          {getInitials(alumnus.name)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Name and Role */}
                <div className="text-center mb-3">
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{alumnus.name}</h3>
                  <p className="text-gray-600 font-medium">{alumnus.role}</p>
                  <p className="text-sm text-gray-500">{alumnus.company}</p>
                </div>

                {/* Bio */}
                <div className="mb-4">
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {alumnus.bio || 'No bio available'}
                  </p>
                </div>

                {/* Skills */}
                {alumnus.skills && alumnus.skills.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2 justify-center">
                      {alumnus.skills.slice(0, 4).map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                      {alumnus.skills.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                          +{alumnus.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Connect Button */}
                <div className="text-center">
                  <a
                    href={alumnus.linkedin || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={!alumnus.linkedin}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}