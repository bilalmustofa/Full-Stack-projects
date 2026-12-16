/**
 * useAuth Hook
 *
 * Convenience hook for reading authentication state (`user`, `token`, `isAuthenticated`, `isAdmin`)
 * and calling `login` / `logout` actions from `AuthProvider`.
 */
import { useContext } from "react";
import { AuthContext } from "../context/authContextInstance.js";

/**
 * Accesses the current authentication context.
 *
 * @returns {{
 *   user: { id: string, email: string, role: string } | null,
 *   token: string | null,
 *   isAuthenticated: boolean,
 *   isAdmin: boolean,
 *   login: (authData: { user: object, token: string }) => void,
 *   logout: () => Promise<void>
 * }}
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider.");
    }
    return context;
};
