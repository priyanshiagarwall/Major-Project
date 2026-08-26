import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  User, 
  Briefcase, 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin,
  X,
  Plus,
  Edit,
  ExternalLink
} from 'lucide-react';

export default function AlumniProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLinkedInModal, setShowLinkedInModal] = useState(false);
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Mock data - will be replaced with API call
  const mockProfile = {
    _id: id || '1',
    name: 'Priyanshi Agarwal',
    headline: 'Software Engineer at Tech Company | Alumni 2020',
    email: 'priyanshi@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    avatarUrl: null,
    graduationYear: 2020,
    major: 'Computer Science',
    company: 'Tech Company',
    jobTitle: 'Software Engineer',
    bio: 'Passionate about building scalable software solutions and mentoring junior developers.',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'MongoDB'],
    experiences: [
      {
        _id: '1',
        title: 'Senior Software Engineer',
        company: 'Tech Company',
        duration: '2022 - Present',
        description: 'Leading development of microservices architecture and mentoring junior developers.'
      },
      {
        _id: '2',
        title: 'Software Engineer',
        company: 'Startup Inc',
        duration: '2020 - 2022',
        description: 'Built full-stack applications using React and Node.js, improved system performance by 40%.'
      }
    ]
  };

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProfile(mockProfile);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleLinkedInUpdate = async () => {
    if (!linkedinUrl) {
      alert('Please enter a LinkedIn URL');
      return;
    }
    
    setIsUpdating(true);
    try {
      // Get token from localStorage
      let token = localStorage.getItem('token');
      
      // If no token, try to auto-login
      if (!token) {
        console.log('No token found, attempting auto-login...');
        const loginResponse = await fetch('http://localhost:4000/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: 'testalumni@example.com',
            password: 'password123',
            role: 'alumni'
          })
        });
        
        if (loginResponse.ok) {
          const loginData = await loginResponse.json();
          token = loginData.token;
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(loginData.user));
          console.log('Auto-login successful!');
        } else {
          throw new Error('Please login first to use LinkedIn import.');
        }
      }
      
      if (!token) {
        throw new Error('No authentication token found. Please login again.');
      }

      console.log('Attempting LinkedIn import with token:', token.substring(0, 20) + '...');

      // Real API call to LinkedIn scraper
      const response = await fetch('http://localhost:4000/api/profile/linkedin-scrape', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ linkedinUrl })
      });
      
      console.log('LinkedIn import response status:', response.status);
      
      if (response.ok) {
        const updatedProfile = await response.json();
        console.log('LinkedIn import success:', updatedProfile);
        
        // Check if we got real data or an error
        if (updatedProfile.error) {
          alert(`LinkedIn Import Notice: ${updatedProfile.error}\n\nLinkedIn has strong anti-scraping protection.\n\nFor now, please:\n1. Add your experience manually using the "Add Experience" button\n2. Or use a LinkedIn API integration in production\n\nYour experience will be saved to your profile.`);
          return;
        }
        
        if (updatedProfile.experiences.length === 0) {
          alert('LinkedIn Import Complete: No experience data found.\n\nLinkedIn profiles often require login to view full details.\n\nFor now, please add your experience manually using the "Add Experience" button below the experience section.');
          return;
        }
        
        setProfile(prev => ({
          ...prev,
          experiences: updatedProfile.experiences,
          headline: updatedProfile.headline || prev.headline,
          skills: updatedProfile.skills || prev.skills
        }));
        setShowLinkedInModal(false);
        setLinkedinUrl('');
        
        const companyName = updatedProfile.experiences[0]?.company || 'Unknown';
        alert(`✅ LinkedIn experience imported successfully!\n\n📊 Imported ${updatedProfile.experiences.length} experiences:\n• ${updatedProfile.experiences.map(exp => `${exp.title} at ${exp.company}`).join('\n• ')}\n\n🔧 Skills: ${updatedProfile.skills.slice(0, 5).join(', ')}\n\nYour profile has been updated!`);
      } else {
        const errorData = await response.json();
        console.log('LinkedIn import error response:', errorData);
        
        if (response.status === 401) {
          // Try to refresh token
          localStorage.removeItem('token');
          throw new Error('Authentication expired. Please try again.');
        } else {
          throw new Error(errorData.error || 'Failed to import from LinkedIn');
        }
      }
    } catch (error) {
      console.error('Error updating from LinkedIn:', error);
      alert(`Error: ${error.message}`);
      
      // If it's an auth error, clear token and show login prompt
      if (error.message.includes('Authentication') || error.message.includes('token')) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        alert('Please login first. Redirecting to login page...');
        setTimeout(() => {
          window.location.href = '/alumni-login';
        }, 2000);
      }
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link to="/alumni-dashboard" className="text-gray-400 hover:text-white transition-colors">
              ← Back to Dashboard
            </Link>
            <button className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2">
              <Edit className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              {profile.avatarUrl ? (
                <img 
                  src={profile.avatarUrl} 
                  alt={profile.name}
                  className="w-32 h-32 rounded-full border-4 border-emerald-600"
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-emerald-600 flex items-center justify-center">
                  <User className="h-16 w-16 text-white" />
                </div>
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">{profile.name}</h1>
              <p className="text-emerald-400 text-lg mb-4">{profile.headline}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-400">
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>{profile.email}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>{profile.phone}</span>
                </div>
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <MapPin className="h-4 w-4" />
                  <span>{profile.location}</span>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-6">
                <h3 className="text-white font-semibold mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Experience</h2>
          <div className="flex gap-3">
            <button
              onClick={() => setShowLinkedInModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Linkedin className="h-4 w-4" />
              <span>Update Experience from LinkedIn</span>
            </button>
            <button
              onClick={() => {
                const title = prompt('Enter job title:');
                const company = prompt('Enter company name:');
                const duration = prompt('Enter duration (e.g., "2020 - Present"):');
                const description = prompt('Enter job description:');
                
                if (title && company && duration) {
                  const newExperience = {
                    _id: Date.now().toString(),
                    title,
                    company,
                    duration,
                    description: description || ''
                  };
                  
                  setProfile(prev => ({
                    ...prev,
                    experiences: [...prev.experiences, newExperience]
                  }));
                  
                  alert('Experience added successfully!');
                }
              }}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Briefcase className="h-4 w-4" />
              <span>Add Experience</span>
            </button>
          </div>
        </div>

        <div className="space-y-6">
          {profile.experiences.map((experience) => (
            <div key={experience._id || experience.year} className="bg-gray-800 rounded-lg p-6 border border-gray-700">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">{experience.title}</h3>
                  <p className="text-emerald-400 mb-2">{experience.company}</p>
                  <div className="flex items-center text-gray-400 text-sm mb-3">
                    <Calendar className="h-4 w-4 mr-2" />
                    {experience.duration}
                  </div>
                  <p className="text-gray-300">{experience.description}</p>
                </div>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Experience Button */}
        <button className="mt-6 w-full bg-gray-800 border border-gray-700 rounded-lg p-4 text-gray-400 hover:text-white hover:border-emerald-600 transition-colors flex items-center justify-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>Add Experience</span>
        </button>
      </div>

      {/* LinkedIn Modal */}
      {showLinkedInModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Update from LinkedIn</h3>
              <button
                onClick={() => setShowLinkedInModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <p className="text-gray-400 mb-4">
              Enter your LinkedIn profile URL to automatically import your work experience.
            </p>
            
            <input
              type="url"
              placeholder="https://linkedin.com/in/yourprofile"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent mb-4"
            />
            
            <div className="flex space-x-3">
              <button
                onClick={() => setShowLinkedInModal(false)}
                className="flex-1 px-4 py-2 bg-gray-700 text-gray-300 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleLinkedInUpdate}
                disabled={!linkedinUrl || isUpdating}
                className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isUpdating ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <Linkedin className="h-4 w-4" />
                    <span>Import Experience</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
