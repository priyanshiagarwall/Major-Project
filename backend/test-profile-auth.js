import http from 'http';

// Test profile authentication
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
        'Authorization': 'Bearer test-token'
    }
};

console.log('Testing profile authentication...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        if (res.statusCode === 401) {
            console.log('❌ Authentication failed - token issue');
        } else if (res.statusCode === 200) {
            console.log('✅ Authentication successful');
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(testData);
req.end();
