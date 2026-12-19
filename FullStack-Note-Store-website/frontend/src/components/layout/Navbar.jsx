/**
 * Navbar Component
 *
 * Responsive top navigation bar featuring brand logo, active route links
 * (including conditional Admin link), authenticated user details, logout action,
 * and a collapsible mobile menu.
 */
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
    FaBars,
    FaTimes,
    FaStickyNote,
    FaPlus,
    FaHome,
    FaSignOutAlt,
    FaUserShield,
} from "react-icons/fa";
import Button from "../common/Button";

// Base navigation items (`end: true` prevents `/notes` from matching `/notes/create`)
const BASE_NAV_LINKS = [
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
 * Computes responsive navigation link classes based on active route state.
 *
 * @param {{ isActive: boolean }} state
 * @returns {string}
 */
const getLinkStyles = ({ isActive }) =>
    `flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
        isActive
            ? "bg-blue-50 text-blue-600"
            : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
    }`;

/**
 * Renders the application navigation bar with desktop and mobile layouts.
 *
 * @param {object} props
 * @param {{ email?: string, role?: string } | null} [props.user] - Authenticated user object
 * @param {() => void} [props.onLogout] - Callback triggered when the user clicks Logout
 * @returns {import('react').JSX.Element}
 */
const Navbar = ({ user, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);
    const toggleMenu = () => setIsMenuOpen((prev) => !prev);

    const handleLogout = () => {
        closeMenu();
        onLogout?.();
    };

    const userEmail = user?.email || "My Account";
    const userRole = user?.role || "USER";
    const navLinks =
        userRole === "ADMIN" ? [...BASE_NAV_LINKS, ADMIN_LINK] : BASE_NAV_LINKS;

    return (
        <nav
            aria-label="Main navigation"
            className="w-full bg-white border-b border-gray-200 sticky top-0 z-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 flex items-center justify-between gap-4">
                    {/* Brand Logo */}
                    <Link
                        to="/dashboard"
                        onClick={closeMenu}
                        className="flex items-center gap-2 shrink-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <div className="bg-blue-600 text-white p-2 rounded-lg">
                            <FaStickyNote size={20} aria-hidden="true" />
                        </div>
                        <span className="text-lg sm:text-xl font-bold text-gray-800">
                            Note<span className="text-blue-600">Store</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-2">
                        {navLinks.map(({ name, path, Icon, end }) => (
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
                    </div>

                    {/* Desktop User Info & Logout */}
                    <div className="hidden md:flex items-center gap-4">
                        <div className="text-right min-w-0">
                            <p
                                className="text-sm font-semibold text-gray-800 truncate max-w-[180px]"
                                title={userEmail}
                            >
                                {userEmail}
                            </p>
                            <p className="text-xs text-gray-500">{userRole}</p>
                        </div>

                        <Button
                            variant="dangerGhost"
                            size="sm"
                            onClick={handleLogout}
                        >
                            <FaSignOutAlt aria-hidden="true" />
                            <span>Logout</span>
                        </Button>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleMenu}
                        className="md:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-nav-menu"
                    >
                        {isMenuOpen ? (
                            <FaTimes aria-hidden="true" />
                        ) : (
                            <FaBars aria-hidden="true" />
                        )}
                    </Button>
                </div>

                {/* Mobile Collapsible Navigation */}
                {isMenuOpen && (
                    <div
                        id="mobile-nav-menu"
                        className="md:hidden border-t border-gray-100 py-4 space-y-2"
                    >
                        <div className="px-3 pb-3 mb-2 border-b border-gray-100">
                            <p className="text-sm font-semibold text-gray-800 truncate">
                                {userEmail}
                            </p>
                            <p className="text-xs text-gray-500">{userRole}</p>
                        </div>

                        {navLinks.map(({ name, path, Icon, end }) => (
                            <NavLink
                                key={path}
                                to={path}
                                end={end}
                                onClick={closeMenu}
                                className={getLinkStyles}
                            >
                                <Icon aria-hidden="true" />
                                <span>{name}</span>
                            </NavLink>
                        ))}

                        <Button
                            variant="dangerGhost"
                            size="sm"
                            onClick={handleLogout}
                            className="w-full justify-start"
                        >
                            <FaSignOutAlt aria-hidden="true" />
                            <span>Logout</span>
                        </Button>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
