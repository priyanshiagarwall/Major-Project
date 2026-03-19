import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AlumniRegisterPage() {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to the register page with alumni tab selected
        navigate('/register?tab=alumni', { replace: true });
    }, [navigate]);

    return null; // This will be replaced by the redirect
}
