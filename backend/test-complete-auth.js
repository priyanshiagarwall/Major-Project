import http from 'http';

// Test registration
function testRegistration() {
    const testData = JSON.stringify({
        name: 'PRIYANSHI AGARWAL',
        email: 'priyanshiagarwalxc28@gmail.com',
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

    console.log('Testing registration...');

    const req = http.request(options, (res) => {
        console.log(`Registration Status: ${res.statusCode}`);
        
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            console.log('Registration Response:', data);
            
            if (res.statusCode === 201) {
                const response = JSON.parse(data);
                console.log('Registration successful! Token:', response.token);
                testLogin();
            } else {
                console.log('Registration failed');
            }
        });
    });

    req.on('error', (e) => {
        console.error(`Problem with registration request: ${e.message}`);
    });

    req.write(testData);
    req.end();
}

// Test login
function testLogin() {
    const loginData = JSON.stringify({
        email: 'priyanshiagarwalxc28@gmail.com',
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
            
            if (res.statusCode === 200) {
                const response = JSON.parse(data);
                console.log('Login successful! Token:', response.token);
                testProtectedRoute(response.token);
            } else {
                console.log('Login failed');
            }
        });
    });

    loginReq.on('error', (e) => {
        console.error(`Problem with login request: ${e.message}`);
    });

    loginReq.write(loginData);
    loginReq.end();
}

// Test protected route
function testProtectedRoute(token) {
    const options = {
        hostname: 'localhost',
        port: 4000,
        path: '/api/auth/me',
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    };

    console.log('Testing protected route...');

    const req = http.request(options, (res) => {
        console.log(`Protected Route Status: ${res.statusCode}`);
        
        let data = '';
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            console.log('Protected Route Response:', data);
        });
    });

    req.on('error', (e) => {
        console.error(`Problem with protected route request: ${e.message}`);
    });

    req.end();
}

// Start testing
testRegistration();
