import User from '../models/User.js';
import Alumni from '../models/Alumni.js';
import { scrapeLinkedInProfile } from '../services/linkedinApiService.js';

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const userRole = req.user.role;
    
    // Use the correct model based on user role
    const Model = userRole === 'alumni' ? Alumni : User;
    const user = await Model.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      headline: user.headline,
      avatarUrl: user.avatarUrl,
      graduationYear: user.graduationYear,
      major: user.major,
      company: user.company,
      jobTitle: user.jobTitle,
      location: user.location,
      bio: user.bio,
      skills: user.skills || [],
      careerJourney: user.careerJourney || [],
      phone: user.phone,
      linkedinUrl: user.linkedinUrl
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

// Update user profile
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const updates = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      profile: {
        _id: user._id,
        name: user.name,
        email: user.email,
        headline: user.headline,
        avatarUrl: user.avatarUrl,
        graduationYear: user.graduationYear,
        major: user.major,
        company: user.company,
        jobTitle: user.jobTitle,
        location: user.location,
        bio: user.bio,
        skills: user.skills || [],
        careerJourney: user.careerJourney || [],
        phone: user.phone,
        linkedinUrl: user.linkedinUrl
      }
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

// Add experience to career journey
export const addExperience = async (req, res) => {
  try {
    const userId = req.user._id;
    const { title, company, duration, description } = req.body;

    if (!title || !company || !duration) {
      return res.status(400).json({ error: 'Title, company, and duration are required' });
    }

    const newExperience = {
      title,
      company,
      duration,
      description: description || '',
      year: new Date().getFullYear()
    };

    const user = await User.findByIdAndUpdate(
      userId,
      { $push: { careerJourney: newExperience } },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Experience added successfully',
      experience: newExperience
    });
  } catch (error) {
    console.error('Error adding experience:', error);
    res.status(500).json({ error: 'Failed to add experience' });
  }
};

// Update experience
export const updateExperience = async (req, res) => {
  try {
    const userId = req.user._id;
    const { experienceId } = req.params;
    const updates = req.body;

    const user = await User.findOneAndUpdate(
      { 
        _id: userId,
        'careerJourney._id': experienceId 
      },
      { 
        $set: { 
          'careerJourney.$': updates 
        } 
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User or experience not found' });
    }

    const updatedExperience = user.careerJourney.find(
      exp => exp._id.toString() === experienceId
    );

    res.json({
      message: 'Experience updated successfully',
      experience: updatedExperience
    });
  } catch (error) {
    console.error('Error updating experience:', error);
    res.status(500).json({ error: 'Failed to update experience' });
  }
};

// Delete experience
export const deleteExperience = async (req, res) => {
  try {
    const userId = req.user._id;
    const { experienceId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { $pull: { careerJourney: { _id: experienceId } } },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Experience deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting experience:', error);
    res.status(500).json({ error: 'Failed to delete experience' });
  }
};

// Import experience from LinkedIn
export const importFromLinkedIn = async (req, res) => {
  try {
    const userId = req.user._id;
    const userRole = req.user.role;
    const { linkedinUrl } = req.body;

    if (!linkedinUrl) {
      return res.status(400).json({ error: 'LinkedIn URL is required' });
    }

    // Validate LinkedIn URL format
    const linkedinRegex = /^https?:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/;
    if (!linkedinRegex.test(linkedinUrl)) {
      return res.status(400).json({ error: 'Invalid LinkedIn URL format' });
    }

    console.log(`Processing LinkedIn import for user ${userId}: ${linkedinUrl}`);

    // Scrape LinkedIn profile
    const profileData = await scrapeLinkedInProfile(linkedinUrl);

    console.log('LinkedIn API service returned:', {
      name: profileData.name,
      experiencesCount: profileData.experiences.length,
      skillsCount: profileData.skills.length,
      hasError: !!profileData.error
    });

    // Check if we got any data
    if (!profileData.experiences || profileData.experiences.length === 0) {
      console.log('No experiences found, returning error message');
      return res.status(400).json({ 
        error: profileData.error || 'No experience data found on LinkedIn profile' 
      });
    }

    // Use the correct model based on user role
    const Model = userRole === 'alumni' ? Alumni : User;
    
    // Update user's career journey with LinkedIn experiences
    const user = await Model.findByIdAndUpdate(
      userId,
      { 
        $set: { 
          careerJourney: profileData.experiences,
          linkedinUrl: linkedinUrl,
          headline: profileData.headline || '',
          skills: profileData.skills || []
        } 
      },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    console.log(`Successfully imported ${profileData.experiences.length} experiences for user ${userId}`);

    res.json({
      message: 'Experience imported successfully from LinkedIn',
      experiences: user.careerJourney,
      headline: user.headline,
      skills: user.skills
    });
  } catch (error) {
    console.error('Error importing from LinkedIn:', error);
    if (error.message.includes('LinkedIn profile not found')) {
      return res.status(404).json({ error: 'LinkedIn profile not found or is private' });
    }
    if (error.message.includes('rate limit')) {
      return res.status(429).json({ error: 'LinkedIn scraping rate limit exceeded. Please try again later.' });
    }
    res.status(500).json({ error: 'Failed to import from LinkedIn' });
  }
};

// Get public profile (for other users to view)
export const getPublicProfile = async (req, res) => {
  try {
    const { profileId } = req.params;

    const user = await User.findById(profileId).select('-password -email -phone');

    if (!user) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      headline: user.headline,
      avatarUrl: user.avatarUrl,
      graduationYear: user.graduationYear,
      major: user.major,
      company: user.company,
      jobTitle: user.jobTitle,
      location: user.location,
      bio: user.bio,
      skills: user.skills || [],
      careerJourney: user.careerJourney || []
    });
  } catch (error) {
    console.error('Error fetching public profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};
