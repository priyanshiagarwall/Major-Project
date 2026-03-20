import http from 'http';

const testData = JSON.stringify({
    name: 'New Test User',
    email: 'newtest@example.com',
    password: 'password123',
    role: 'student'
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

console.log('Creating new user...');

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
        data += chunk;
    });
    
    res.on('end', () => {
        console.log('Response:', data);
        
        if (res.statusCode === 201) {
            console.log('User created successfully! Testing login...');
            testLogin();
        }
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(testData);
req.end();

function testLogin() {
    const loginData = JSON.stringify({
        email: 'newtest@example.com',
        password: 'password123'
    });

    const loginOptions = {
        hostname: 'localhost',
        port: 4000,
        path: '/api/auth/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(loginData)
        }
    };

    console.log('Testing login...');

    const loginReq = http.request(loginOptions, (res) => {
        console.log(`Login Status: ${res.statusCode}`);
        
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            console.log('Login Response:', data);
        });
    });

    loginReq.on('error', (e) => {
        console.error(`Problem with login request: ${e.message}`);
    });

    loginReq.write(loginData);
    loginReq.end();
}
