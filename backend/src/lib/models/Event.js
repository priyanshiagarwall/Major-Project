import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  location: String,
  description: String,
  imageUrl: String,
  type: { type: String, enum: ['Webinar', 'Reunion', 'Workshop'] }
}, { timestamps: true });

export default mongoose.model('Event', eventSchema);