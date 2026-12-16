/**
 * Authentication Context Provider
 *
 * Manages authenticated user session state, localStorage persistence,
 * login/logout actions, and automatic cleanup on 401 unauthorized events.
 */
import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./authContextInstance.js";
import { logoutUser } from "../services/auth.service.js";

/**
 * Safely parses stored user JSON from localStorage.
 *
 * @returns {{ id: string, email: string, role: string } | null}
 */
const readStoredUser = () => {
    try {
        const raw = localStorage.getItem("user");
        return raw ? JSON.parse(raw) : null;
    } catch {
        localStorage.removeItem("user");
        return null;
    }
};

/**
 * Provides authentication state and helpers to the component tree.
 *
 * @param {{ children: import('react').ReactNode }} props
 * @returns {import('react').JSX.Element}
 */
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token"));
    const [user, setUser] = useState(() => readStoredUser());

    const clearSession = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => clearSession();
        window.addEventListener("auth:unauthorized", handleUnauthorized);
        return () =>
            window.removeEventListener("auth:unauthorized", handleUnauthorized);
    }, [clearSession]);

    const login = useCallback((authData) => {
        if (authData?.token) {
            localStorage.setItem("token", authData.token);
            setToken(authData.token);
        }
        if (authData?.user) {
            localStorage.setItem("user", JSON.stringify(authData.user));
            setUser(authData.user);
        }
    }, []);

    const logout = useCallback(async () => {
        try {
            if (localStorage.getItem("token")) {
                await logoutUser();
            }
        } catch {
            // Proceed with local session purge even if token is already expired
        } finally {
            clearSession();
        }
    }, [clearSession]);

    const value = {
        user,
        token,
        isAuthenticated: Boolean(token && user),
        isAdmin: user?.role === "ADMIN",
        login,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
