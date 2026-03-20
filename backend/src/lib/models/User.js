import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'alumni', 'admin'], default: 'student' },
  avatarUrl: String,
  // Profile fields (mostly for Alumni)
  graduationYear: Number,
  major: String,
  jobTitle: String,
  company: String,
  location: String,
  bio: String,
  skills: [String],
  careerJourney: [{
    year: Number,
    role: String,
    company: String
  }]
}, { timestamps: true });

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.model('User', userSchema);