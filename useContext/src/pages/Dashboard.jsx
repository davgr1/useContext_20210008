import React from "react";
import "../style.css";
import { useAuth } from "../context/AuthContex";
import { useNavigate } from "react-router-dom";
// Dashboard.jsx

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logOut} = useAuth();
    
    const handleLogout = () => {
        if (logOut()) {
            navigate("/");
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-card">
                <h1 className="dashboard-title">¡Bienvenido al Dashboard!</h1>
                <p className="dashboard-user">
                    Hola, <span>{user || "Usuario Logueado"}</span>
                </p>
                <button className="dashboard-button" onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </div>
        </div>
    );
};

export default Dashboard;