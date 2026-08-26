import http from 'http';

// Test the API endpoint directly
const testData = JSON.stringify({
    linkedinUrl: 'https://linkedin.com/in/test'
});

const options = {
    hostname: 'localhost',
    port: 4000,
    path: '/api/profile/linkedin-scrape',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OWMyNzlhODM4ZDM1MDNjOGE1ZDY0MzUiLCJlbWFpbCI6InRlc3RhbHVtbmlAZXhhbXBsZS5jb20iLCJyb2xlIjoiYWx1bW5pIiwiaWF0IjoxNzc1Mzk0ODc2LCJleHAiOjE3NzU0ODEyNzZ9.PWL3SJj9yeoYyVIXxXUF7JFIuqenfURyjsc9W3F0t7A',
        'Content-Length': Buffer.byteLength(testData)
    }
};

console.log('Testing API endpoint...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        
        try {
            const result = JSON.parse(data);
            if (res.statusCode === 200) {
                console.log(`✅ Success! Found ${result.experiences.length} experiences`);
                console.log('Profile name:', result.name);
                console.log('Skills:', result.skills.slice(0, 3));
            } else {
                console.log('❌ Failed to import');
                console.log('Error:', result.error);
            }
        } catch (e) {
            console.log('Failed to parse response:', data);
        }
    });
});

req.on('error', (e) => {
    console.error(`Request error: ${e.message}`);
});

req.write(testData);
req.end();
