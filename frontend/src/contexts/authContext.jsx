import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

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
      if (!email || !password) throw new Error('Email and password are required');
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mockUser = {
        id: '123',
        email,
        name: email.split('@')[0],
        role: role || 'student',
        token: 'mock-jwt-token'
      };

      localStorage.setItem('token', mockUser.token);
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);

      // Redirect using React Router
      navigate(`/${role}-dashboard`);
    } catch (err) {
      setError(err.message);
      throw err;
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
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mockUser = {
        ...userData,
        id: 'user-' + Math.random().toString(36).substr(2, 9),
        token: 'mock-jwt-token'
      };

      localStorage.setItem('token', mockUser.token);
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);

      navigate(`/${userData.role}-dashboard`);
    } catch (err) {
      setError(err.message);
      throw err;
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