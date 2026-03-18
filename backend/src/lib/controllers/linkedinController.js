export const fetchLinkedInProfile = async (req, res) => {
    try {
        const { linkedinUrl } = req.body;

        if (!linkedinUrl) {
            return res.status(400).json({ error: 'LinkedIn URL is required' });
        }

        const response = await fetch(
            `https://nubela.co/proxycurl/api/v2/linkedin?url=${encodeURIComponent(linkedinUrl)}`,
            {
                headers: {
                    'Authorization': `Bearer ${process.env.PROXYCURL_API_KEY}`,
                    'Accept': 'application/json'
                }
            }
        );

        if (!response.ok) {
            return res.status(500).json({ error: 'Failed to fetch LinkedIn data' });
        }

        const data = await response.json();

        // Extract specific fields
        const profileData = {
            name: data.full_name,
            headline: data.headline,
            currentPosition: data.occupation,
            company: data.experience?.[0]?.company,
            profileImage: data.profile_pic_url,
            linkedinUrl: data.linkedin_url
        };

        return res.json(profileData);
    } catch (error) {
        console.error('LinkedIn API error:', error);
        return res.status(500).json({ error: 'Internal server error' });
    }
};