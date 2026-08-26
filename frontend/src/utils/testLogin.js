// Test login helper for development
export const testLogin = async () => {
  try {
    const response = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: 'testalumni@example.com',
        password: 'password123',
        role: 'alumni'
      })
    });

    if (response.ok) {
      const data = await response.json();
      console.log('Login successful!');
      console.log('Token:', data.token);
      
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      alert('Login successful! Token stored in localStorage.');
      return data.token;
    } else {
      const error = await response.json();
      console.error('Login failed:', error);
      alert('Login failed: ' + (error.error || error.message));
      return null;
    }
  } catch (error) {
    console.error('Login error:', error);
    alert('Login error: ' + error.message);
    return null;
  }
};

// Add this to window for easy testing in browser console
if (typeof window !== 'undefined') {
  window.testLogin = testLogin;
  console.log('testLogin function available in console. Type: testLogin()');
}
