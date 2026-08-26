import http from 'http';

// Create a test alumni user
const userData = JSON.stringify({
    name: 'Test Alumni',
    email: 'testalumni@example.com',
    password: 'password123',
    role: 'alumni',
    graduationYear: 2020,
    major: 'Computer Science',
    jobTitle: 'Software Engineer',
    company: 'Tech Company'
});

const options = {
    hostname: 'localhost',
    port: 4000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(userData)
    }
};

console.log('Creating test alumni user...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        if (res.statusCode === 201) {
            console.log('✅ Test user created successfully!');
            console.log('Now you can login with:');
            console.log('Email: testalumni@example.com');
            console.log('Password: password123');
            console.log('Role: alumni');
        } else {
            console.log('❌ Failed to create test user');
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(userData);
req.end();
