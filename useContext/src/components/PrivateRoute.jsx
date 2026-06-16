import React  from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContex";;
 
const PrivateRoute = () => {
    const { isLoggedIn } = useAuth();
 
    return isLoggedIn ? <Outlet /> : <Navigate to="/" />;
};
 
export default PrivateRoute;