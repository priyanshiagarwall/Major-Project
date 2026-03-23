import Student from '../models/Student.js';
import Alumni from '../models/Alumni.js';
import bcrypt from 'bcryptjs';

// Register controller - handles both student and alumni registration
export const register = async (req, res) => {
  try {
<<<<<<< HEAD
    const {
      name,
      email,
      password,
      role,
      graduationYear,
      major,
      jobTitle,
      company,
      location,
      bio,
      skills,
      interests,
      industry,
      experience,
      linkedinProfile
    } = req.body;

    // Debug logging to check what fields are being received
    console.log('Request body fields:', {
      name,
      email,
      role,
      graduationYear,
      major,
      jobTitle,
      company,
      location,
      bio,
      skills,
      interests,
      industry,
      experience,
      linkedinProfile
    });
=======
    const { name, email, password, role, graduationYear, major, jobTitle, company, location, bio, skills, interests, industry, experience, linkedinProfile } = req.body;

    // Debug logging to check what fields are being received
    console.log('Request body fields:', { name, email, role, graduationYear, major, jobTitle, company, location, bio, skills, interests, industry, experience, linkedinProfile });
>>>>>>> e86dbdf (Database changes)
    console.log('Industry field specifically:', industry);

    // Basic Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "Missing required fields: name, email, password, role" });
    }

    // Validate role
    if (!['student', 'alumni'].includes(role)) {
      return res.status(400).json({ error: "Invalid role. Must be 'student' or 'alumni'" });
    }

    console.log(`Registering ${role}: ${name}`);

    // Select the appropriate model based on role
    const Model = role === 'student' ? Student : Alumni;

    // Check if user already exists in the appropriate collection
    const existingUser = await Model.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: `User with this email already exists as a ${role}` });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user data based on role
    const userData = {
      name,
      email,
      password: hashedPassword,
      role,
    };

    // Add role-specific fields
    if (role === 'student') {
      userData.interests = interests || [];
      userData.seekingMentorship = true;
      userData.careerGoals = [];
      if (graduationYear) userData.graduationYear = graduationYear;
      if (major) userData.major = major;
      if (skills) userData.skills = Array.isArray(skills) ? skills : [skills];
      if (bio) userData.bio = bio;
    } else if (role === 'alumni') {
      userData.willingToMentor = true;
      userData.mentorshipAreas = [];
      userData.careerJourney = [];
      userData.achievements = [];
      if (graduationYear) userData.graduationYear = graduationYear;
      if (major) userData.major = major;
      if (jobTitle) userData.jobTitle = jobTitle;
      if (company) userData.company = company;
      if (location) userData.location = location;
      if (skills) userData.skills = Array.isArray(skills) ? skills : [skills];
      if (bio) userData.bio = bio;
      if (industry) userData.industry = industry;
      if (experience) userData.experience = experience;
      if (linkedinProfile) userData.linkedinProfile = linkedinProfile;
    }

    const user = await Model.create(userData);

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      message: `${role.charAt(0).toUpperCase() + role.slice(1)} registered successfully`,
      user: userResponse
    });
  } catch (err) {
    console.error("Registration error:", err);
    if (err.code === 11000) {
      return res.status(400).json({ error: "User with this email already exists" });
    }
    res.status(500).json({ error: err.message });
  }
};

// Login controller with strict role validation
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Basic Validation
    if (!email || !password || !role) {
      return res.status(400).json({ error: "Missing required fields: email, password, role" });
    }

    // Validate role
    if (!['student', 'alumni'].includes(role)) {
      return res.status(400).json({ error: "Invalid role. Must be 'student' or 'alumni'" });
    }

    console.log(`Login attempt for ${role}: ${email}`);

    // Select the appropriate model based on role - THIS IS THE KEY FIX
    const Model = role === 'student' ? Student : Alumni;

    // Only search in the appropriate collection
    const user = await Model.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: `User not found in ${role} collection. Please check your email and role selection.`
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Remove password from response
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      message: `${role.charAt(0).toUpperCase() + role.slice(1)} login successful`,
      user: userResponse
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
};
