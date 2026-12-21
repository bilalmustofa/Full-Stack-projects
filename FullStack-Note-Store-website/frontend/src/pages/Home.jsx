/**
 * Home (Landing / Hero) Page
 *
 * Publicly accessible landing page visible to all visitors at `/`.
 * Showcases NoteStore's features and adapts navigation actions based on authentication state.
 */
import { Link } from "react-router-dom";
import {
    FaStickyNote,
    FaLock,
    FaBolt,
    FaMobileAlt,
    FaArrowRight,
    FaCheckCircle,
} from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";

const CURRENT_YEAR = new Date().getFullYear();

const FEATURES = [
    {
        title: "Fast Note Management",
        description:
            "Create, search, edit, and organize your personal notes and reminders in seconds.",
        Icon: FaBolt,
        iconBg: "bg-blue-50 text-blue-600",
    },
    {
        title: "Private & Secure",
        description:
            "Protected with JWT authentication, salted password hashing, and strict user data isolation.",
        Icon: FaLock,
        iconBg: "bg-purple-50 text-purple-600",
    },
    {
        title: "Responsive Everywhere",
        description:
            "Designed mobile-first so your notes look clean and stay readable on phones, tablets, and desktops.",
        Icon: FaMobileAlt,
        iconBg: "bg-emerald-50 text-emerald-600",
    },
];

const PREVIEW_NOTES = [
    {
        title: "Project Roadmap",
        snippet: "Finalize API endpoints, connect React dashboard, deploy.",
        tag: "Work",
    },
    {
        title: "Weekly Reading List",
        snippet: "Clean Architecture chapters 4-7 and database indexing notes.",
        tag: "Study",
    },
    {
        title: "Quick Reminders",
        snippet: "Backup MySQL schema and review security checklist.",
        tag: "Personal",
    },
];

/**
 * Renders the public NoteStore Hero / Landing page.
 *
 * @returns {import('react').JSX.Element}
 */
const Home = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
            {/* Public Top Header */}
            <header className="w-full bg-white/90 backdrop-blur-xs border-b border-gray-200 sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
                    <Link
                        to="/"
                        className="flex items-center gap-2 shrink-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <div className="bg-blue-600 text-white p-2 rounded-lg">
                            <FaStickyNote size={20} aria-hidden="true" />
                        </div>
                        <span className="text-lg sm:text-xl font-bold text-gray-800">
                            Note<span className="text-blue-600">Store</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-2 sm:gap-3">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                <span>Go to Dashboard</span>
                                <FaArrowRight size={13} aria-hidden="true" />
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                >
                                    <span>Get Started</span>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-1">
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                        {/* Hero Copy & CTAs */}
                        <div className="text-center lg:text-left">
                            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs sm:text-sm font-semibold text-blue-600 border border-blue-100">
                                <FaCheckCircle aria-hidden="true" />
                                Simple, Private &amp; Organized
                            </span>

                            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
                                Your personal space for{" "}
                                <span className="text-blue-600">
                                    ideas &amp; notes
                                </span>
                                .
                            </h1>

                            <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
                                Capture thoughts, manage daily reminders, and
                                keep your notes neatly organized and securely
                                backed up in one clean workspace.
                            </p>

                            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                                {isAuthenticated ? (
                                    <>
                                        <Link
                                            to="/dashboard"
                                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                        >
                                            <span>Open Dashboard</span>
                                            <FaArrowRight aria-hidden="true" />
                                        </Link>
                                        <Link
                                            to="/notes"
                                            className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                                        >
                                            View My Notes
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            to="/register"
                                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                        >
                                            <span>Create Free Account</span>
                                            <FaArrowRight aria-hidden="true" />
                                        </Link>
                                        <Link
                                            to="/login"
                                            className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-xl bg-white border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
                                        >
                                            Sign In
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Interactive Workspace Preview Card */}
                        <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 shadow-lg">
                            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-red-400" />
                                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                                </div>
                                <span className="text-xs font-medium text-gray-400">
                                    NoteStore Workspace
                                </span>
                            </div>

                            <div className="mt-4 space-y-3">
                                {PREVIEW_NOTES.map((item) => (
                                    <div
                                        key={item.title}
                                        className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition hover:border-blue-200 hover:bg-blue-50/30"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <h3 className="text-sm font-semibold text-gray-800">
                                                {item.title}
                                            </h3>
                                            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                                                {item.tag}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs sm:text-sm text-gray-600">
                                            {item.snippet}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="bg-white border-t border-gray-200 py-12 sm:py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-10">
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                Everything you need to stay organized
                            </h2>
                            <p className="mt-2 text-sm sm:text-base text-gray-600">
                                Built for clarity, speed, and privacy across all
                                your devices.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {FEATURES.map(({ title, description, Icon, iconBg }) => (
                                <div
                                    key={title}
                                    className="rounded-2xl border border-gray-200 bg-gray-50/50 p-6 transition hover:shadow-md"
                                >
                                    <div
                                        className={`inline-flex p-3 rounded-xl ${iconBg}`}
                                    >
                                        <Icon size={20} aria-hidden="true" />
                                    </div>
                                    <h3 className="mt-4 text-lg font-semibold text-gray-800">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                                        {description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-200 bg-white py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
                    <p>Note Store © {CURRENT_YEAR}. All rights reserved.</p>
                    <div className="flex items-center gap-4">
                        {isAuthenticated ? (
                            <Link
                                to="/dashboard"
                                className="hover:text-blue-600 transition"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="hover:text-blue-600 transition"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="hover:text-blue-600 transition"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
