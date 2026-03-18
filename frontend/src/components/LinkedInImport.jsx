import React, { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Linkedin } from 'lucide-react';

export function LinkedInImport({ onDataFetched }) {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);

    const handleImport = async () => {
        setLoading(true);
        try {
            // CALLING YOUR REAL EXPRESS BACKEND
            const res = await axios.post('http://localhost:5000/api/linkedin/fetch-profile', { linkedinUrl: url });
            onDataFetched(res.data);
        } catch (err) {
            alert("Failed to import LinkedIn profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex gap-2">
            <Input 
                placeholder="LinkedIn Profile URL" 
                value={url} 
                onChange={(e) => setUrl(e.target.value)} 
            />
            <Button onClick={handleImport} disabled={loading || !url}>
                {loading ? <Loader2 className="animate-spin" /> : <Linkedin className="mr-2" />}
                Import
            </Button>
        </div>
    );
}