import React, { useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Wand2 } from 'lucide-react';

export function MentorshipForm() {
  const [profile, setProfile] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/match-mentors', {
        menteeProfile: profile
      });
      setSuggestions(res.data.mentorSuggestions);
    } catch (err) {
      alert("Error finding mentors");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      {!suggestions ? (
        <Card>
          <CardHeader>
            <CardTitle>Find Your Perfect Mentor</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Textarea 
                value={profile} 
                onChange={(e) => setProfile(e.target.value)}
                placeholder="Tell us about your goals..."
                className="min-h-[150px]"
              />
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="animate-spin mr-2"/> : <Wand2 className="mr-2"/>}
                Find Matches
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Suggested Mentors:</h3>
          {suggestions.map((name, i) => (
            <Card key={i} className="p-4"><p className="font-medium">{name}</p></Card>
          ))}
          <Button variant="outline" onClick={() => setSuggestions(null)}>Search Again</Button>
        </div>
      )}
    </div>
  );
}