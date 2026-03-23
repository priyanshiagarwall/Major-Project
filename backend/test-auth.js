import fetch from 'node-fetch';

const API_BASE = 'http://localhost:4000/api/auth';

async function testAuth() {
    try {
        console.log('Testing registration...');
        
        // Test registration
        const registerResponse = await fetch(`${API_BASE}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name: 'Test User',
                email: 'test@example.com',
                password: 'password123',
                role: 'student'
            })
        });

        const registerData = await registerResponse.json();
        console.log('Register response:', registerResponse.status, registerData);

        if (registerResponse.ok && registerData.token) {
            console.log('Registration successful! Testing login...');
            
            // Test login
            const loginResponse = await fetch(`${API_BASE}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: 'test@example.com',
                    password: 'password123'
                })
            });

            const loginData = await loginResponse.json();
            console.log('Login response:', loginResponse.status, loginData);

            if (loginResponse.ok && loginData.token) {
                console.log('Login successful! Testing protected route...');
                
                // Test protected route
                const meResponse = await fetch(`${API_BASE}/me`, {
                    headers: {
                        'Authorization': `Bearer ${loginData.token}`
                    }
                });

                const meData = await meResponse.json();
                console.log('Protected route response:', meResponse.status, meData);
            }
        }

    } catch (error) {
        console.error('Test failed:', error);
    }
}

testAuth();
