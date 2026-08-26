import Student from '../models/Student.js';
import Alumni from '../models/Alumni.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Register controller - handles both student and alumni registration
export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role,
      graduationYear,
      // major,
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

    // Debug logging to check fields
    console.log(`Attempting to register ${role}: ${email}`);
    console.log('Industry received:', industry);

    // 1. Basic Validation
    if (!name || !email || !password || !role) {
      return res.status(400).json({ error: "Missing required fields: name, email, password, role" });
    }

    // 2. Validate role
    if (!['student', 'alumni'].includes(role)) {
      return res.status(400).json({ error: "Invalid role. Must be 'student' or 'alumni'" });
    }

    // 3. Select Model based on role
    const Model = role === 'student' ? Student : Alumni;

    // 4. Check if user already exists in the specific collection
    const existingUser = await Model.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: `User with this email already exists as a ${role}` });
    }

    // 5. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 6. Construct user data object
    const userData = {
      name,
      email,
      password: hashedPassword,
      role,
    };

    // 7. Add role-specific fields
    if (role === 'student') {
      userData.interests = interests || [];
      userData.seekingMentorship = true;
      if (graduationYear) userData.graduationYear = graduationYear;
      // if (major) userData.major = major;
      if (skills) userData.skills = Array.isArray(skills) ? skills : [skills];
      if (bio) userData.bio = bio;
    } else if (role === 'alumni') {
      userData.willingToMentor = true;
      if (graduationYear) userData.graduationYear = graduationYear;
      // if (major) userData.major = major;
      if (jobTitle) userData.jobTitle = jobTitle;
      if (company) userData.company = company;
      if (location) userData.location = location;
      if (skills) userData.skills = Array.isArray(skills) ? skills : [skills];
      if (bio) userData.bio = bio;
      if (industry) userData.industry = industry;
      if (experience) userData.experience = experience;
      if (linkedinProfile) userData.linkedinProfile = linkedinProfile;
    }

    // 8. Save to MongoDB
    const user = await Model.create(userData);

    // 9. Return response without password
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

    // Validate role selection
    if (!['student', 'alumni'].includes(role)) {
      return res.status(400).json({ error: "Invalid role selection." });
    }

    console.log(`Login attempt for ${role}: ${email}`);

    // Selection of correct collection to prevent "Student logging in as Alumni"
    const Model = role === 'student' ? Student : Alumni;
    const user = await Model.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: `Account not found for ${email} in the ${role} portal.`
      });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const userResponse = user.toObject();
    delete userResponse.password;

    // Generate JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.status(200).json({
      message: `${role.charAt(0).toUpperCase() + role.slice(1)} login successful`,
      user: userResponse,
      token: token
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: err.message });
  }
};