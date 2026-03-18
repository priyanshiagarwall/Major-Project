import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AlumniRegisterPage() {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to the register page with a query parameter
        navigate('/register?tab=alumni', { replace: true });
    }, [navigate]);

    return (
        <div className="flex items-center justify-center h-screen">
            <p>Redirecting to registration...</p>
        </div>
    );
}