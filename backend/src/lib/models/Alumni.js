import mongoose from 'mongoose';

const alumniSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'alumni' },
  avatarUrl: String,
  graduationYear: { type: Number, required: true },
  // major: { type: String, required: true },
  // jobTitle: String,
  // company: String,
  // location: String,
  // bio: String,
  skills: [String],
  industry: String,
  experience: String,
  linkedinProfile: String,
  githubProfile: String,
  willingToMentor: { type: Boolean, default: true },
  mentorshipAreas: [String],
  careerJourney: [{
    year: Number,
    role: String,
    company: String,
    description: String
  }],
  achievements: [String],
  socialLinks: {
    twitter: String,
    linkedin: String,
    github: String,
    website: String
  }
}, { timestamps: true });

export default mongoose.model('Alumni', alumniSchema);