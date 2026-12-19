/**
 * DashboardLayout Component
 *
 * Responsive application shell combining the sticky top Navbar,
 * desktop Sidebar, and a scrollable main content area for nested routes.
 * Automatically integrates with AuthContext while allowing optional prop overrides.
 */
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

/**
 * Renders the authenticated dashboard layout wrapper.
 *
 * @param {object} props
 * @param {{ email?: string, role?: string } | null} [props.user] - Optional user override
 * @param {() => void} [props.onLogout] - Optional logout callback override
 * @param {import('react').ReactNode} [props.children] - Optional direct children (defaults to `<Outlet />`)
 * @returns {import('react').JSX.Element}
 */
const DashboardLayout = ({ user: userProp, onLogout: onLogoutProp, children }) => {
    const navigate = useNavigate();
    const { user: authUser, logout } = useAuth();

    const activeUser = userProp ?? authUser;

    const handleLogout = async () => {
        if (onLogoutProp) {
            await onLogoutProp();
        } else {
            await logout();
        }
        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Top Sticky Navigation */}
            <Navbar user={activeUser} onLogout={handleLogout} />

            {/* Main Dashboard Shell: Desktop Sidebar + Content Area */}
            <div className="flex flex-1">
                <Sidebar user={activeUser} onLogout={handleLogout} />

                <main id="main-content" className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
                    <div className="max-w-7xl mx-auto w-full">
                        {children || <Outlet />}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
