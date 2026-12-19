/**
 * Sidebar Component
 *
 * Desktop-focused vertical navigation sidebar displaying user profile info,
 * route navigation links (including conditional Admin link), and logout action.
 */
import { NavLink } from "react-router-dom";
import {
    FaHome,
    FaStickyNote,
    FaPlus,
    FaSignOutAlt,
    FaUser,
    FaUserShield,
} from "react-icons/fa";
import Button from "../common/Button";

// Current year computed once at module load to keep component rendering pure
const CURRENT_YEAR = new Date().getFullYear();

// Primary sidebar items (`end: true` prevents `/notes` from staying active on `/notes/create`)
const BASE_SIDEBAR_LINKS = [
    { name: "Dashboard", path: "/dashboard", Icon: FaHome, end: true },
    { name: "My Notes", path: "/notes", Icon: FaStickyNote, end: true },
    { name: "Create Note", path: "/notes/create", Icon: FaPlus, end: false },
];

const ADMIN_LINK = {
    name: "Admin Panel",
    path: "/admin",
    Icon: FaUserShield,
    end: false,
};

/**
 * Computes sidebar navigation link classes based on active route state.
 *
 * @param {{ isActive: boolean }} state
 * @returns {string}
 */
const getLinkStyles = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        isActive
            ? "bg-blue-50 text-blue-600"
            : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
    }`;

/**
 * Renders the responsive desktop sidebar navigation panel.
 *
 * @param {object} props
 * @param {{ email?: string, role?: string } | null} [props.user] - Authenticated user object
 * @param {() => void} [props.onLogout] - Callback triggered when the user clicks Logout
 * @returns {import('react').JSX.Element}
 */
const Sidebar = ({ user, onLogout }) => {
    const userEmail = user?.email || "My Account";
    const userRole = user?.role || "USER";
    const sidebarLinks =
        userRole === "ADMIN"
            ? [...BASE_SIDEBAR_LINKS, ADMIN_LINK]
            : BASE_SIDEBAR_LINKS;

    return (
        <aside className="hidden md:flex flex-col shrink-0 w-64 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto bg-white border-r border-gray-200">
            {/* User Profile Summary */}
            <div className="p-5 border-b border-gray-100">
                <div className="flex items-center gap-3">
                    <div className="w-11 h-11 shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                        <FaUser size={18} aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                        <p
                            className="text-sm font-semibold text-gray-800 truncate"
                            title={userEmail}
                        >
                            {userEmail}
                        </p>
                        <p className="text-xs text-gray-500">{userRole}</p>
                    </div>
                </div>
            </div>

            {/* Navigation Menu */}
            <div className="flex-1 p-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-3">
                    Menu
                </p>

                <nav aria-label="Sidebar navigation" className="space-y-2">
                    {sidebarLinks.map(({ name, path, Icon, end }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={end}
                            className={getLinkStyles}
                        >
                            <Icon aria-hidden="true" />
                            <span>{name}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Logout & Footer */}
            <div className="p-4 border-t border-gray-100">
                <Button
                    variant="dangerGhost"
                    size="sm"
                    onClick={onLogout}
                    className="w-full justify-start gap-3 px-4 py-3"
                >
                    <FaSignOutAlt aria-hidden="true" />
                    <span>Logout</span>
                </Button>

                <p className="text-xs text-gray-400 text-center mt-4">
                    Note Store © {CURRENT_YEAR}
                </p>
            </div>
        </aside>
    );
};

export default Sidebar;
