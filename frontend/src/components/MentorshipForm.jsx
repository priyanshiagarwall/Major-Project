import { useState } from 'react';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/Card';
import { Label } from './ui/Label';
import { Textarea } from './ui/Textarea';
import { Button } from './ui/Button';
import { Loader2, Wand2, ArrowLeft } from 'lucide-react';
import { MentorCard } from './MentorCard';

export function MentorshipForm() {
  const [profile, setProfile] = useState('');
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/match-mentors', { menteeProfile: profile });
      setSuggestions(res.data.mentorSuggestions);
    } catch (err) {
      alert("Matching failed");
    } finally {
      setLoading(false);
    }
  };

  if (suggestions) {
    return (
      <div className="space-y-8">
        <Button variant="ghost" onClick={() => setSuggestions(null)}><ArrowLeft className="mr-2 h-4 w-4" /> Back</Button>
        {suggestions.map((name, i) => <MentorCard key={i} name={name} />)}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>Find Your Perfect Mentor</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Label>Your Profile & Goals</Label>
          <Textarea value={profile} onChange={(e) => setProfile(e.target.value)} required />
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? <Loader2 className="animate-spin" /> : <Wand2 className="mr-2" />} Find Mentors
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}