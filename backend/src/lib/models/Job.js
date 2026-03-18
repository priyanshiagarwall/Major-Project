import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, enum: ['Full-time', 'Internship'], default: 'Full-time' },
  description: { type: String, required: true },
  applyLink: String,
  postedBy: { type: String, required: true }, // Usually the Alumnus Name
  postedById: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Job', jobSchema);