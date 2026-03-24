import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        if (token && userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setLoading(false);
      }
    };
    initializeAuth();
  }, []);

  const login = async (email, password, role) => {
    setLoading(true);
    setError(null);
    try {
      if (!email || !password || !role) throw new Error('Email, password, and role are required');

      // Make actual API call with role parameter
<<<<<<< HEAD
      const response = await axios.post('http://localhost:4000/api/auth/login', {
=======
      const response = await axios.post('http://localhost:5001/api/auth/login', {
>>>>>>> f522fc1738a9e43ae3222d527bc7dd50284c1ef0
        email,
        password,
        role
      });

<<<<<<< HEAD
      const { user: userData } = response.data;
=======
      const { user: userData, message } = response.data;
>>>>>>> f522fc1738a9e43ae3222d527bc7dd50284c1ef0

      // Store token and user data
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

<<<<<<< HEAD
=======
      // Redirect using React Router
>>>>>>> f522fc1738a9e43ae3222d527bc7dd50284c1ef0
      navigate(`/${role}-dashboard`);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Login failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      if (!userData.email || !userData.password || !userData.name || !userData.role) {
        throw new Error('All required fields must be filled');
      }

<<<<<<< HEAD
<<<<<<< HEAD
      const response = await axios.post('http://localhost:4000/api/auth/register', userData);
      const { user: newUser } = response.data;
=======
      // Make actual API call
      const response = await axios.post('http://localhost:4000/api/auth/register', userData);

      const { user: newUser, message } = response.data;
>>>>>>> e86dbdf (Database changes)
=======
      // Make actual API call
      const response = await axios.post('http://localhost:5001/api/auth/register', userData);

      const { user: newUser, message } = response.data;
>>>>>>> f522fc1738a9e43ae3222d527bc7dd50284c1ef0

      // Store token and user data
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      localStorage.setItem('user', JSON.stringify(newUser));
      setUser(newUser);

      navigate(`/${userData.role}-dashboard`);
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Registration failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, error }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}