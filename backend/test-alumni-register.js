import http from 'http';

// Test alumni registration
const testData = JSON.stringify({
    name: 'Test Alumni',
    email: 'testalumni@example.com',
    password: 'password123',
    role: 'alumni',
    graduationYear: 2020,
    company: 'Tech Company',
    jobTitle: 'Software Engineer'
});

const options = {
    hostname: 'localhost',
    port: 4000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(testData)
    }
};

console.log('Testing alumni registration...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        if (res.statusCode === 201) {
            const response = JSON.parse(data);
            console.log('✅ Alumni registration successful!');
            console.log(`User: ${response.user.name} (${response.user.role})`);
            console.log('Should redirect to alumni-dashboard');
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(testData);
req.end();
