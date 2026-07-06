import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../auth.context';

export const ProtectedRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    // ONLY show the loading screen on the very first initial page load.
    // If we already have a user, don't drop the children just because 'loading' changes.
    if (loading) {
        return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};