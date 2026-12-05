import { Navigate } from "react-router-dom";

// Component for protecting private routes

function privateRoutes ({children}) {
    const isLoggedIn = localStorage.getItem("user");

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }
    return children;
}
export default privateRoutes;