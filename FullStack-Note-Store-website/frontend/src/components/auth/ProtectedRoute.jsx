/**
 * Route Guard Components
 *
 * `ProtectedRoute`: Restricts routes to authenticated users (and optionally admins).
 * `PublicRoute`: Redirects already-authenticated users away from login/register pages.
 */
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/**
 * Protects private routes and optional admin-only routes.
 *
 * @param {object} props
 * @param {boolean} [props.requireAdmin=false] - Requires `ADMIN` role when true
 * @returns {import('react').JSX.Element}
 */
export const ProtectedRoute = ({ requireAdmin = false }) => {
    const { isAuthenticated, isAdmin } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requireAdmin && !isAdmin) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

/**
 * Redirects authenticated users to `/dashboard` when visiting auth pages.
 *
 * @returns {import('react').JSX.Element}
 */
export const PublicRoute = () => {
    const { isAuthenticated } = useAuth();

    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};
