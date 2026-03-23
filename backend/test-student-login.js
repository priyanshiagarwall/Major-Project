import http from 'http';

// Test student login with existing user
const testData = JSON.stringify({
    email: 'priyanshiagarwalxc28@gmail.com',
    password: 'password123'
});

const options = {
    hostname: 'localhost',
    port: 4000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(testData)
    }
};

console.log('Testing student login with existing user...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        if (res.statusCode === 200) {
            const response = JSON.parse(data);
            console.log('✅ Student login successful!');
            console.log(`User: ${response.user.name} (${response.user.role})`);
            console.log('Your student login page should work now.');
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(testData);
req.end();
