import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <p className="text-gray-400">
                    Loading...
                </p>
            </div>
        );
    }
     
    if (!user) {
         return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
