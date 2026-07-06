import { login, register, getMe, logout } from "../services/auth.api";
import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";

export const useAuth = () => {
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;

    async function handleRegister({ username, email, password }) {
        try {
            setLoading(true);
            const data = await register({ username, email, password });
            setUser(data.user);
        } catch (error) {
            console.log("Register Error:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogin({ username, email, password }) {
        try {
            setLoading(true);
            const data = await login({ username, email, password });
            setUser(data.user);
        } catch (error) {
            console.log("Login Error:", error);
        } finally {
            setLoading(false);
        }
    }

    async function handleGetMe() {
        try {
            setLoading(true);
            const data = await getMe();
            setUser(data.user);
        } catch (error) {
            console.log("GetMe Error:", error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        try {
            setLoading(true);
            await logout();
            setUser(null);
        } catch (error) {
            console.log("Logout Error:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        handleGetMe();
    }, []);

    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout,
        handleGetMe
    };
};