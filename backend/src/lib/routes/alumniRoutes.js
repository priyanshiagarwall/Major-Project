import express from 'express';

const router = express.Router();

// Mock data for development - replace with database queries
const mockAlumni = [
  {
    _id: '1',
    name: 'Anu Sharma',
    role: 'Senior Software Engineer',
    company: 'Google',
    bio: 'Passionate about building scalable web applications and mentoring the next generation of developers.',
    skills: ['React', 'Node.js', 'TypeScript', 'Marketing', 'Leadership'],
    profileImage: null, // Will use placeholder
    linkedin: 'https://www.linkedin.com/in/anu-sharma-2002/'
  },
  {
    _id: '2',
    name: 'John Doe',
    role: 'Product Manager',
    company: 'Microsoft',
    bio: 'Experienced product manager with a background in software development and user experience design.',
    skills: ['Product Strategy', 'Agile', 'UX Design', 'Data Analysis'],
    profileImage: null,
    linkedin: 'https://www.linkedin.com/in/john-doe/'
  }
];

// Get all alumni
router.get('/', async (req, res) => {
  try {
    // TODO: Replace with database query:
    // const alumni = await Alumni.find({});
    // res.json(alumni);

    // For now, return mock data
    res.json(mockAlumni);
  } catch (error) {
    console.error('Error fetching alumni:', error);
    res.status(500).json({ error: 'Failed to fetch alumni' });
  }
});

// Get alumni by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // TODO: Replace with database query:
    // const alumnus = await Alumni.findById(id);
    // if (!alumnus) return res.status(404).json({ error: 'Alumnus not found' });
    // res.json(alumnus);

    // For now, find in mock data
    const alumnus = mockAlumni.find(a => a._id === id);
    if (!alumnus) {
      return res.status(404).json({ error: 'Alumnus not found' });
    }
    res.json(alumnus);
  } catch (error) {
    console.error('Error fetching alumnus:', error);
    res.status(500).json({ error: 'Failed to fetch alumnus' });
  }
});

// Create alumni profile
router.post('/', async (req, res) => {
  try {
    const { name, role, company, bio, skills, profileImage, linkedin } = req.body;

    // TODO: Replace with database creation:
    // const newAlumni = new Alumni({
    //   name, role, company, bio, skills, profileImage, linkedin
    // });
    // await newAlumni.save();
    // res.status(201).json(newAlumni);

    // For now, add to mock data (in-memory only)
    const newAlumni = {
      _id: Date.now().toString(),
      name,
      role,
      company,
      bio,
      skills: skills || [],
      profileImage,
      linkedin
    };
    mockAlumni.push(newAlumni);

    res.status(201).json(newAlumni);
  } catch (error) {
    console.error('Error creating alumni profile:', error);
    res.status(500).json({ error: 'Failed to create alumni profile' });
  }
});

// Update alumni profile
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, company, bio, skills, profileImage, linkedin } = req.body;

    // TODO: Replace with database update:
    // const updatedAlumni = await Alumni.findByIdAndUpdate(
    //   id, 
    //   { name, role, company, bio, skills, profileImage, linkedin },
    //   { new: true }
    // );
    // if (!updatedAlumni) return res.status(404).json({ error: 'Alumnus not found' });
    // res.json(updatedAlumni);

    // For now, update in mock data
    const index = mockAlumni.findIndex(a => a._id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Alumnus not found' });
    }

    mockAlumni[index] = { ...mockAlumni[index], name, role, company, bio, skills, profileImage, linkedin };
    res.json(mockAlumni[index]);
  } catch (error) {
    console.error('Error updating alumni profile:', error);
    res.status(500).json({ error: 'Failed to update alumni profile' });
  }
});

// Delete alumni profile
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // TODO: Replace with database deletion:
    // const deletedAlumni = await Alumni.findByIdAndDelete(id);
    // if (!deletedAlumni) return res.status(404).json({ error: 'Alumnus not found' });
    // res.json({ message: 'Alumni profile deleted successfully' });

    // For now, remove from mock data
    const index = mockAlumni.findIndex(a => a._id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Alumnus not found' });
    }

    mockAlumni.splice(index, 1);
    res.json({ message: 'Alumni profile deleted successfully' });
  } catch (error) {
    console.error('Error deleting alumni profile:', error);
    res.status(500).json({ error: 'Failed to delete alumni profile' });
  }
});

export default router;
