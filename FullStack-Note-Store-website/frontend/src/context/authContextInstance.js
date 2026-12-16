/**
 * Auth Context Instance
 *
 * Shared React Context object consumed by `AuthProvider` and `useAuth`.
 */
import { createContext } from "react";

export const AuthContext = createContext(null);
