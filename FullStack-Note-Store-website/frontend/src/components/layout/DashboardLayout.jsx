/**
 * DashboardLayout Component
 *
 * Responsive application shell combining the sticky top Navbar,
 * desktop Sidebar, and a scrollable main content area for nested routes.
 */
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Sidebar from "./Sidebar.jsx";

/**
 * Renders the authenticated dashboard layout wrapper.
 *
 * @param {object} props
 * @param {{ email?: string, role?: string } | null} [props.user] - Authenticated user object
 * @param {() => void} [props.onLogout] - Callback triggered when the user logs out
 * @param {import('react').ReactNode} [props.children] - Optional direct children (defaults to `<Outlet />`)
 * @returns {import('react').JSX.Element}
 */
const DashboardLayout = ({ user, onLogout, children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Top Sticky Navigation */}
            <Navbar user={user} onLogout={onLogout} />

            {/* Main Dashboard Shell: Desktop Sidebar + Content Area */}
            <div className="flex flex-1">
                <Sidebar user={user} onLogout={onLogout} />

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
