import React from 'react';
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, Calendar, MessageSquare, Settings, User, Linkedin } from "lucide-react";

const AlumniDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Alumni Dashboard</h1>
        <p className="text-gray-400">Welcome back! Manage your profile and connect with the community.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profile Views</CardTitle>
            <User className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">245</div>
            <p className="text-xs text-gray-400">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mentorship Requests</CardTitle>
            <Users className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-gray-400">3 pending</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Job Posted</CardTitle>
            <Briefcase className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-gray-400">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Events Attended</CardTitle>
            <Calendar className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-gray-400">This year</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-green-400" />
              Profile Management
            </CardTitle>
            <CardDescription>
              Update your profile information and professional details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/profile">
              <Button className="w-full bg-green-400 text-gray-900 hover:bg-green-500">
                View Profile
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-green-400" />
              Post Opportunities
            </CardTitle>
            <CardDescription>
              Share job openings and internship opportunities with students
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-green-400 text-gray-900 hover:bg-green-500">
              Post Job
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-green-400" />
              Mentorship
            </CardTitle>
            <CardDescription>
              Guide and mentor current students in their career journey
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-green-400 text-gray-900 hover:bg-green-500">
              View Requests
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Linkedin className="h-5 w-5 text-green-400" />
              LinkedIn Integration
            </CardTitle>
            <CardDescription>
              Import your work experience from LinkedIn profile
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/profile">
              <Button className="w-full bg-green-400 text-gray-900 hover:bg-green-500">
                Import from LinkedIn
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Profile Section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-6 w-6 text-green-400" />
            Your Profile
          </CardTitle>
          <CardDescription>
            Quick overview of your professional profile
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 bg-green-400 rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-gray-900" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">Your Name</h3>
              <p className="text-emerald-400 mb-2">Software Engineer at Tech Company</p>
              <p className="text-gray-400 mb-4">Alumni 2020 • Computer Science</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm">JavaScript</span>
                <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm">React</span>
                <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm">Node.js</span>
                <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded-full text-sm">Python</span>
              </div>
              <div className="flex gap-3">
                <Link to="/profile">
                  <Button className="bg-green-400 text-gray-900 hover:bg-green-500">
                    View Full Profile
                  </Button>
                </Link>
                <Link to="/profile">
                  <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                    Edit Profile
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-green-400" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium">New mentorship request from John Doe</p>
                <p className="text-sm text-gray-400">Computer Science student seeking guidance</p>
              </div>
              <Button variant="outline" size="sm">View</Button>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium">Profile viewed by 5 people this week</p>
                <p className="text-sm text-gray-400">Your profile is getting noticed!</p>
              </div>
              <Button variant="outline" size="sm">Stats</Button>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div>
                <p className="font-medium">Upcoming alumni meetup</p>
                <p className="text-sm text-gray-400">March 25, 2024 - Virtual Event</p>
              </div>
              <Button variant="outline" size="sm">RSVP</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <div className="mt-8 flex flex-wrap gap-4">
        <Link to="/directory">
          <Button variant="outline">Browse Alumni</Button>
        </Link>
        <Link to="/mentorship">
          <Button variant="outline">Mentorship Program</Button>
        </Link>
        <Link to="/jobs">
          <Button variant="outline">Job Board</Button>
        </Link>
        <Link to="/events">
          <Button variant="outline">Events</Button>
        </Link>
      </div>
    </div>
  );
};

export default AlumniDashboard;
