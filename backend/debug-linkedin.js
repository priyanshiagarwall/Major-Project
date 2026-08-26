import http from 'http';

// Test with a real LinkedIn profile
const linkedinData = JSON.stringify({
    linkedinUrl: 'https://linkedin.com/in/test'  // Simple test URL
});

const options = {
    hostname: 'localhost',
    port: 4000,
    path: '/api/profile/linkedin-scrape',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWMyNzlhODM4ZDM1MDNjOGE1ZDY0MzUiLCJlbWFpbCI6InRlc3RhbHVtbmlAZXhhbXBsZS5jb20iLCJyb2xlIjoiYWx1bW5pIiwiaWF0IjoxNzc1Mzk0ODc2LCJleHAiOjE3NzU0ODEyNzZ9.PWL3SJj9yeoYyVIXxXUF7JFIuqenfURyjsc9W3F0t7A',
        'Content-Length': Buffer.byteLength(linkedinData)
    }
};

console.log('Testing LinkedIn API service with test profile...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        
        if (res.statusCode === 200) {
            const result = JSON.parse(data);
            console.log(`✅ Success! Found ${result.experiences.length} experiences`);
            if (result.experiences.length > 0) {
                console.log('First experience:', result.experiences[0]);
                console.log('Profile name:', result.name);
                console.log('Skills:', result.skills.slice(0, 3));
            }
        } else {
            console.log('❌ Failed to scrape LinkedIn');
            const error = JSON.parse(data);
            console.log('Error details:', error.error);
        }
    });
});

req.on('error', (e) => {
    console.error(`Request error: ${e.message}`);
});

req.write(linkedinData);
req.end();
