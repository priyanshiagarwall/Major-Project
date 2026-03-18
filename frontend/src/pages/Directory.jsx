import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { AlumniCard } from '@/components/AlumniCard';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function DirectoryPage() {
  const [alumni, setAlumni] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchAlumni = async () => {
      const res = await axios.get('http://localhost:5000/api/alumni');
      setAlumni(res.data);
    };
    fetchAlumni();
  }, []);

  const filtered = alumni.filter(a => 
    a.name.toLowerCase().includes(search.toLowerCase()) || 
    a.major.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Alumni Directory</h1>
        <div className="max-w-md mx-auto relative">
          <Input 
            placeholder="Search alumni..." 
            className="pl-10" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {filtered.map(person => (
          <AlumniCard key={person._id} alumnus={person} />
        ))}
      </div>
    </div>
  );
}