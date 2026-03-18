import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { alumni } from '@/lib/placeholdersData'; // Use the correct filename
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/Avatar';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Briefcase, MapPin, ArrowLeft } from 'lucide-react';

export default function AlumnusDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const person = alumni.find((a) => a.id === id);

  if (!person) return <p className="p-10">Alumnus not found.</p>;

  return (
    <div className="container mx-auto p-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Directory
      </Button>
      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="p-6 text-center">
          <Avatar className="w-32 h-32 mx-auto mb-4">
            <AvatarImage src={person.avatarUrl} />
            <AvatarFallback>{person.name[0]}</AvatarFallback>
          </Avatar>
          <h1 className="text-2xl font-bold">{person.name}</h1>
          <p className="text-gray-500">Class of {person.graduationYear}</p>
          <div className="flex flex-col gap-2 mt-4 text-sm">
            <span className="flex items-center justify-center gap-2"><Briefcase size={16} /> {person.jobTitle} at {person.company}</span>
            <span className="flex items-center justify-center gap-2"><MapPin size={16} /> {person.location}</span>
          </div>
        </Card>
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4">About</h2>
            <p className="text-gray-600">{person.bio}</p>
          </Card>
        </div>
      </div>
    </div>
  );
}