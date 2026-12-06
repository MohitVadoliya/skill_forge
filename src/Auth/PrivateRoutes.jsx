// import { Navigate } from "react-router-dom";


// // Component for protecting private routes

// function privateRoutes ({children}) {
//     const isLoggedIn = localStorage.getItem("user");

//     if (!isLoggedIn) {
//         return <Navigate to="/login" replace />;
      
//     }
//     return children;
// }
// export default privateRoutes;


import { Navigate, Outlet } from "react-router-dom";

function PrivateRoutes() {

    const isLoggedIn = sessionStorage.getItem("loggedInUser");

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default PrivateRoutes;
