import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../hooks/useAuth';




const Logout = () => {
    const navigate = useNavigate();

    const { loading, handleLogout } = useAuth()

    const logoutHandler = async () => {
        // localStorage.removeItem("token");

        await handleLogout();

        navigate("/login");
    };

    return (
        <button
            onClick={logoutHandler}
            className="fixed top-5 right-5 px-5 py-2 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-red-500/40 transition-all duration-300"
        >
            Logout
        </button>
    );
};

export default Logout;