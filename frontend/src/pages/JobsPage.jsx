import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Briefcase, MapPin, Clock, DollarSign, Search, Filter } from 'lucide-react';

const JobsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockJobs = [
    {
      id: 1,
      title: 'Senior Software Engineer',
      company: 'Tech Corp',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$120k - $180k',
      posted: '2 days ago',
      description: 'Looking for experienced software engineer to join our team...'
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'StartupXYZ',
      location: 'Remote',
      type: 'Full-time',
      salary: '$100k - $150k',
      posted: '1 week ago',
      description: 'Seeking product manager with experience in tech startups...'
    },
    {
      id: 3,
      title: 'UX Designer Intern',
      company: 'Design Studio',
      location: 'New York, NY',
      type: 'Internship',
      salary: '$25/hour',
      posted: '3 days ago',
      description: 'Great opportunity for students to gain real-world experience...'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Job Opportunities</h1>
        <p className="text-gray-400">Discover career opportunities posted by our alumni community</p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Search jobs, companies, or locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Job Listings */}
      <div className="space-y-6">
        {mockJobs.map((job) => (
          <Card key={job.id} className="bg-gray-800 border-gray-700">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl text-white">{job.title}</CardTitle>
                  <CardDescription className="text-gray-400 text-lg">
                    {job.company}
                  </CardDescription>
                </div>
                <span className="bg-green-400 text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                  {job.type}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-gray-300">{job.description}</p>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {job.posted}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="bg-green-400 text-gray-900 hover:bg-green-500">
                    Apply Now
                  </Button>
                  <Button variant="outline">
                    Save Job
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <Button variant="outline" size="lg">
          Load More Jobs
        </Button>
      </div>
    </div>
  );
};

export default JobsPage;
