import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StudentRegisterPage() {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to the main register page with the student tab selected
        navigate('/register?tab=student', { replace: true });
    }, [navigate]);

    return null; // This will be replaced by the redirect
}
