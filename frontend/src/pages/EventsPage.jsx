import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar, MapPin, Clock, Users, Search, Filter } from 'lucide-react';

const EventsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockEvents = [
    {
      id: 1,
      title: 'Alumni Networking Meetup',
      date: 'March 25, 2024',
      time: '6:00 PM - 8:00 PM',
      location: 'Virtual Event',
      type: 'Networking',
      attendees: 45,
      description: 'Connect with fellow alumni and expand your professional network.',
      image: '/api/placeholder/400/200'
    },
    {
      id: 2,
      title: 'Career Development Workshop',
      date: 'April 2, 2024',
      time: '2:00 PM - 4:00 PM',
      location: 'University Campus',
      type: 'Workshop',
      attendees: 30,
      description: 'Learn strategies for career advancement and personal branding.',
      image: '/api/placeholder/400/200'
    },
    {
      id: 3,
      title: 'Annual Alumni Gala',
      date: 'April 15, 2024',
      time: '7:00 PM - 11:00 PM',
      location: 'Grand Hotel Downtown',
      type: 'Social',
      attendees: 150,
      description: 'Join us for an elegant evening of celebration and reunion.',
      image: '/api/placeholder/400/200'
    }
  ];

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'Networking':
        return 'bg-blue-400 text-gray-900';
      case 'Workshop':
        return 'bg-purple-400 text-gray-900';
      case 'Social':
        return 'bg-pink-400 text-gray-900';
      default:
        return 'bg-green-400 text-gray-900';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Upcoming Events</h1>
        <p className="text-gray-400">Stay connected with the alumni community through our events</p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            type="text"
            placeholder="Search events..."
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

      {/* Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockEvents.map((event) => (
          <Card key={event.id} className="bg-gray-800 border-gray-700 overflow-hidden">
            {/* Event Image Placeholder */}
            <div className="h-48 bg-gray-700 flex items-center justify-center">
              <Calendar className="h-12 w-12 text-gray-500" />
            </div>
            
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="text-lg text-white line-clamp-2">
                  {event.title}
                </CardTitle>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getEventTypeColor(event.type)}`}>
                  {event.type}
                </span>
              </div>
              <CardDescription className="text-gray-400">
                {event.description}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Event Details */}
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar className="h-4 w-4 text-green-400" />
                  {event.date}
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Clock className="h-4 w-4 text-green-400" />
                  {event.time}
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <MapPin className="h-4 w-4 text-green-400" />
                  {event.location}
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <Users className="h-4 w-4 text-green-400" />
                  {event.attendees} attending
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button className="flex-1 bg-green-400 text-gray-900 hover:bg-green-500">
                  Register
                </Button>
                <Button variant="outline" size="sm">
                  Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-8 text-center">
        <Button variant="outline" size="lg">
          Load More Events
        </Button>
      </div>
    </div>
  );
};

export default EventsPage;
