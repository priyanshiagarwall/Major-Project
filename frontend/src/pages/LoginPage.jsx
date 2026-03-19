import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/Alert';
import { Loader2, AlertCircle, LogIn } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
    const navigate = useNavigate();
    const { login, error: authError, loading: authLoading } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'student'
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await login(formData.email, formData.password, formData.role);
        } catch (err) {
            // Error is handled by AuthContext
        } finally {
            setIsLoading(false);
        }
    };

    const isLoadingState = isLoading || authLoading;
    const errorToDisplay = authError;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-green-400 bg-opacity-20 p-3 rounded-xl">
                            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
                    <p className="mt-2 text-sm text-gray-300">
                        Don't have an account?{' '}
                        <Link to="/register" className="font-medium text-green-400 hover:text-green-300 transition-colors">
                            Sign up here
                        </Link>
                    </p>
                </div>

                {errorToDisplay && (
                    <Alert variant="destructive" className="mb-6">
                        <AlertCircle className="h-4 w-4" />
                    </Alert>
                )}

                <Card className="border border-gray-700 bg-gray-800 shadow-xl">
                    <CardHeader className="border-b border-gray-700">
                        <CardTitle className="text-white">Sign In</CardTitle>
                        <p className="text-sm text-gray-400 mt-1">Enter your credentials to access your account</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="role" className="text-gray-300">I am a</Label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full bg-gray-700 border-gray-600 text-white rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-400 focus:border-transparent"
                                >
                                    <option value="student">Student</option>
                                    <option value="alumni">Alumni</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-gray-300">Email</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent"
                                    placeholder="Enter your email"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-gray-300">Password</Label>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-2 focus:ring-green-400 focus:border-transparent"
                                    placeholder="Enter your password"
                                />
                            </div>
                            <Button
                                type="submit"
                                className="w-full mt-6 bg-green-400 hover:bg-green-500 text-gray-900 font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-green-400/20"
                                disabled={isLoadingState}
                            >
                                {isLoadingState ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Signing in...
                                    </>
                                ) : (
                                    <>
                                        <LogIn className="mr-2 h-4 w-4" />
                                        Sign In
                                    </>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="text-center pt-4 border-t border-gray-700">
                    <p className="text-sm text-gray-400">
                        <Link to="/student-login" className="text-green-400 hover:text-green-300 transition-colors mr-4">
                            Student Login
                        </Link>
                        <Link to="/alumni-login" className="text-green-400 hover:text-green-300 transition-colors mr-4">
                            Alumni Login
                        </Link>
                        <Link to="/admin-login" className="text-green-400 hover:text-green-300 transition-colors">
                            Admin Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
