import User from '../models/User.js';

export const getAllAlumni = async (req, res) => {
  try {
    const alumni = await User.find({ role: 'alumni' });
    res.json(alumni);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch alumni" });
  }
};

export const getAlumnusById = async (req, res) => {
  try {
    const alumnus = await User.findById(req.params.id);
    if (!alumnus) return res.status(404).json({ error: "Alumnus not found" });
    res.json(alumnus);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};