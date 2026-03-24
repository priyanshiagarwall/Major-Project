import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'student' },
  avatarUrl: String,
  graduationYear: Number,
  // major: String,
  interests: [String],
  skills: [String],
  bio: String,
  seekingMentorship: { type: Boolean, default: true },
  careerGoals: [String],
  linkedinProfile: String,
  githubProfile: String,
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
