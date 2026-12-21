/**
 * Dashboard Page
 *
 * Displays an overview of the authenticated user's notes, quick actions,
 * recent note cards, and an Admin Panel shortcut for administrators.
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus, FaStickyNote, FaUserShield, FaArrowRight } from "react-icons/fa";
import { useAuth } from "../hooks/useAuth";
import { getNotesByUserId } from "../services/notes.service";
import Loader from "../components/common/Loader";
import NoteCard from "../components/notes/NoteCard";

/**
 * Renders the main user dashboard overview page.
 *
 * @returns {import('react').JSX.Element}
 */
const Dashboard = () => {
    const { user, isAdmin } = useAuth();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchNotes = async () => {
            if (!user?.id) {
                setLoading(false);
                return;
            }

            try {
                const res = await getNotesByUserId(user.id);
                if (isMounted) {
                    setNotes(res.data || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.message ||
                            "Failed to load your notes."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchNotes();

        return () => {
            isMounted = false;
        };
    }, [user?.id]);

    const recentNotes = notes.slice(0, 3);

    return (
        <div className="space-y-6 sm:space-y-8">
            {/* Header Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl bg-white p-5 sm:p-6 border border-gray-200 shadow-xs">
                <div className="min-w-0">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                        Welcome back
                    </h1>
                    <p className="mt-1 text-sm text-gray-500 truncate">
                        Signed in as{" "}
                        <span className="font-medium text-gray-700">
                            {user?.email}
                        </span>
                    </p>
                </div>

                <Link
                    to="/notes/create"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full sm:w-auto"
                >
                    <FaPlus aria-hidden="true" />
                    <span>New Note</span>
                </Link>
            </div>

            {/* Summary Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                            <FaStickyNote size={20} aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Total Notes
                            </p>
                            <p className="text-2xl font-bold text-gray-800">
                                {loading ? "—" : notes.length}
                            </p>
                        </div>
                    </div>
                </div>

                <Link
                    to="/notes"
                    className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs hover:border-blue-300 hover:shadow-md transition flex items-center justify-between"
                >
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Manage Notes
                        </p>
                        <p className="mt-1 text-base font-semibold text-gray-800">
                            View all your saved notes
                        </p>
                    </div>
                    <FaArrowRight className="text-blue-600" aria-hidden="true" />
                </Link>

                {isAdmin && (
                    <Link
                        to="/admin"
                        className="rounded-xl border border-purple-200 bg-purple-50/50 p-5 shadow-xs hover:border-purple-300 hover:shadow-md transition flex items-center justify-between"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                                <FaUserShield size={20} aria-hidden="true" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-purple-600 uppercase tracking-wider">
                                    Administrator
                                </p>
                                <p className="text-base font-semibold text-gray-800">
                                    Open Admin Panel
                                </p>
                            </div>
                        </div>
                        <FaArrowRight
                            className="text-purple-600"
                            aria-hidden="true"
                        />
                    </Link>
                )}
            </div>

            {/* Recent Notes Section */}
            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Recent Notes
                    </h2>

                    {notes.length > 0 && (
                        <Link
                            to="/notes"
                            className="text-sm font-medium text-blue-600 hover:text-blue-700"
                        >
                            View all
                        </Link>
                    )}
                </div>

                {loading ? (
                    <Loader message="Loading your notes..." />
                ) : error ? (
                    <div
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                    >
                        {error}
                    </div>
                ) : recentNotes.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
                        <p className="text-gray-600">
                            You haven&apos;t created any notes yet.
                        </p>
                        <Link
                            to="/notes/create"
                            className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Create your first note
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {recentNotes.map((note) => (
                            <NoteCard key={note.id} note={note} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Dashboard;
