import http from 'http';

// First login to get a valid token
const loginData = JSON.stringify({
    email: 'testalumni@example.com',
    password: 'password123',
    role: 'alumni'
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

console.log('Step 1: Logging in to get token...');

const loginReq = http.request(loginOptions, (loginRes) => {
    console.log(`Login Status: ${loginRes.statusCode}`);
    
    let loginData = '';
    loginRes.on('data', (chunk) => {
        loginData += chunk;
    });
    
    loginRes.on('end', () => {
        console.log('Login Response:', loginData);
        
        if (loginRes.statusCode === 200) {
            const response = JSON.parse(loginData);
            const token = response.token;
            console.log('✅ Login successful, got token');
            
            // Now test LinkedIn import with the valid token
            console.log('\nStep 2: Testing LinkedIn import with valid token...');
            
            const linkedinData = JSON.stringify({
                linkedinUrl: 'https://linkedin.com/in/test'
            });
            
            const linkedinOptions = {
                hostname: 'localhost',
                port: 4000,
                path: '/api/profile/linkedin-scrape',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Length': Buffer.byteLength(linkedinData)
                }
            };
            
            const linkedinReq = http.request(linkedinOptions, (linkedinRes) => {
                console.log(`LinkedIn Status: ${linkedinRes.statusCode}`);
                
                let linkedinResponse = '';
                linkedinRes.on('data', (chunk) => {
                    linkedinResponse += chunk;
                });
                
                linkedinRes.on('end', () => {
                    console.log('LinkedIn Response:', linkedinResponse);
                    
                    if (linkedinRes.statusCode === 200) {
                        console.log('✅ LinkedIn import successful!');
                    } else {
                        console.log('❌ LinkedIn import failed');
                    }
                });
            });
            
            linkedinReq.on('error', (e) => {
                console.error(`LinkedIn request error: ${e.message}`);
            });
            
            linkedinReq.write(linkedinData);
            linkedinReq.end();
            
        } else {
            console.log('❌ Login failed');
        }
    });
});

loginReq.on('error', (e) => {
    console.error(`Login request error: ${e.message}`);
});

loginReq.write(loginData);
loginReq.end();
