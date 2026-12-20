
import { Navigate, Outlet } from "react-router";
import { UseAuth } from "../context/UseAuth.js";

function ProtectedRoute() {
    const { isLoggedIn } = UseAuth();

    return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
