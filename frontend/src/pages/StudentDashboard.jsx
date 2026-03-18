import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, Coins, Calendar, HeartHandshake, Building2 } from 'lucide-react';

export default function StudentDashboard() {
  const quickActions = [
    { title: 'Find Alumni', href: '/directory', icon: Users, color: 'bg-blue-50' },
    { title: 'Find a Mentor', href: '/mentorship', icon: HeartHandshake, color: 'bg-orange-50' },
    // ... add others here
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gray-900 text-white p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
                <Building2 className="text-blue-500" />
                <h1 className="text-xl font-bold">AlumniLink</h1>
            </div>
            <nav className="flex gap-4">
                <Link to="/directory" className="hover:text-blue-400">Directory</Link>
                <Link to="/jobs" className="hover:text-blue-400">Jobs</Link>
            </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {quickActions.map((action, i) => (
            <Card key={i} className={`${action.color} border-none shadow-sm hover:shadow-md transition-all`}>
              <CardContent className="p-6">
                <action.icon className="mb-4 text-gray-700" size={24} />
                <h3 className="font-bold mb-2">{action.title}</h3>
                <Button asChild variant="link" className="p-0">
                  <Link to={action.href}>Explore →</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}