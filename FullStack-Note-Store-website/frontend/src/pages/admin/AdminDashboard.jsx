/**
 * AdminDashboard Page
 *
 * Administrator workspace integrating:
 * - User management (`GET /api/users/admin/user`, `DELETE /api/users/admin/user/:userId`)
 * - All notes oversight (`GET /api/notes/admin/readAllNotes`, edit & delete via `/api/notes/:noteId`)
 */
import { useEffect, useState } from "react";
import { FaUsers, FaStickyNote, FaTrash } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import { deleteUserAdmin, getAllUsersAdmin } from "../../services/users.service";
import {
    deleteNoteById,
    getAllNotesAdmin,
    updateNoteById,
} from "../../services/notes.service";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import NoteCard from "../../components/notes/NoteCard";
import NoteForm from "../../components/notes/NoteForm";

/**
 * Formats an ISO timestamp string into a short readable date.
 *
 * @param {string} dateString
 * @returns {string}
 */
const formatDate = (dateString) => {
    if (!dateString) return "—";
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

/**
 * Renders the Admin Panel page for managing users and notes.
 *
 * @returns {import('react').JSX.Element}
 */
const AdminDashboard = () => {
    const { user: currentAdmin } = useAuth();

    const [activeTab, setActiveTab] = useState("users");
    const [users, setUsers] = useState([]);
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [deletingUser, setDeletingUser] = useState(null);
    const [deleteUserLoading, setDeleteUserLoading] = useState(false);

    const [editingNote, setEditingNote] = useState(null);
    const [editNoteLoading, setEditNoteLoading] = useState(false);
    const [editNoteError, setEditNoteError] = useState("");

    const [deletingNote, setDeletingNote] = useState(null);
    const [deleteNoteLoading, setDeleteNoteLoading] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchAdminData = async () => {
            try {
                const [usersRes, notesRes] = await Promise.all([
                    getAllUsersAdmin(),
                    getAllNotesAdmin(),
                ]);

                if (isMounted) {
                    setUsers(usersRes.users || []);
                    setNotes(notesRes.data || []);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.message ||
                            "Failed to load administrative data."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchAdminData();
        return () => {
            isMounted = false;
        };
    }, []);

    const handleConfirmDeleteUser = async () => {
        if (!deletingUser) return;

        setDeleteUserLoading(true);
        try {
            await deleteUserAdmin(deletingUser.id);
            setUsers((prev) =>
                prev.filter((item) => item.id !== deletingUser.id)
            );
            // Cascade-deleted user notes are removed from local state as well
            setNotes((prev) =>
                prev.filter((note) => note.user_id !== deletingUser.id)
            );
            setDeletingUser(null);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to delete user account."
            );
            setDeletingUser(null);
        } finally {
            setDeleteUserLoading(false);
        }
    };

    const handleUpdateNote = async (updates) => {
        if (!editingNote) return;

        setEditNoteLoading(true);
        setEditNoteError("");

        try {
            const res = await updateNoteById(editingNote.id, updates);
            const updatedNote = {
                ...res.data,
                author_email: editingNote.author_email,
            };

            setNotes((prev) =>
                prev.map((item) =>
                    item.id === editingNote.id ? updatedNote : item
                )
            );
            setEditingNote(null);
        } catch (err) {
            setEditNoteError(
                err.response?.data?.message || "Failed to update note."
            );
        } finally {
            setEditNoteLoading(false);
        }
    };

    const handleConfirmDeleteNote = async () => {
        if (!deletingNote) return;

        setDeleteNoteLoading(true);
        try {
            await deleteNoteById(deletingNote.id);
            setNotes((prev) =>
                prev.filter((item) => item.id !== deletingNote.id)
            );
            setDeletingNote(null);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete note.");
            setDeletingNote(null);
        } finally {
            setDeleteNoteLoading(false);
        }
    };

    if (loading) {
        return <Loader message="Loading admin workspace..." />;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                    Admin Panel
                </h1>
                <p className="text-sm text-gray-500">
                    Manage registered accounts and oversee all stored notes.
                </p>
            </div>

            {error && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    {error}
                </div>
            )}

            {/* Overview Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                        <FaUsers size={20} aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Users
                        </p>
                        <p className="text-2xl font-bold text-gray-800">
                            {users.length}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-xs flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-purple-50 text-purple-600">
                        <FaStickyNote size={20} aria-hidden="true" />
                    </div>
                    <div>
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Total Notes
                        </p>
                        <p className="text-2xl font-bold text-gray-800">
                            {notes.length}
                        </p>
                    </div>
                </div>
            </div>

            {/* Section Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-3">
                <Button
                    variant={activeTab === "users" ? "primary" : "secondary"}
                    size="sm"
                    onClick={() => setActiveTab("users")}
                >
                    <FaUsers aria-hidden="true" />
                    <span>Users ({users.length})</span>
                </Button>

                <Button
                    variant={activeTab === "notes" ? "primary" : "secondary"}
                    size="sm"
                    onClick={() => setActiveTab("notes")}
                >
                    <FaStickyNote aria-hidden="true" />
                    <span>All Notes ({notes.length})</span>
                </Button>
            </div>

            {/* Users Table */}
            {activeTab === "users" ? (
                <div className="rounded-xl border border-gray-200 bg-white shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[560px]">
                            <thead>
                                <tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                    <th className="px-4 sm:px-6 py-3">Email</th>
                                    <th className="px-4 sm:px-6 py-3">Role</th>
                                    <th className="px-4 sm:px-6 py-3">Joined</th>
                                    <th className="px-4 sm:px-6 py-3 text-right">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {users.map((account) => {
                                    const isSelf =
                                        account.id === currentAdmin?.id;

                                    return (
                                        <tr
                                            key={account.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-4 sm:px-6 py-4 font-medium text-gray-800">
                                                {account.email}
                                                {isSelf && (
                                                    <span className="ml-2 text-xs text-blue-600">
                                                        (You)
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 sm:px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                        account.role === "ADMIN"
                                                            ? "bg-purple-100 text-purple-700"
                                                            : "bg-gray-100 text-gray-700"
                                                    }`}
                                                >
                                                    {account.role}
                                                </span>
                                            </td>
                                            <td className="px-4 sm:px-6 py-4 text-gray-500">
                                                {formatDate(account.created_at)}
                                            </td>
                                            <td className="px-4 sm:px-6 py-4 text-right">
                                                <Button
                                                    variant="dangerGhost"
                                                    size="sm"
                                                    disabled={isSelf}
                                                    onClick={() =>
                                                        setDeletingUser(account)
                                                    }
                                                    title={
                                                        isSelf
                                                            ? "Cannot delete your own account"
                                                            : `Delete ${account.email}`
                                                    }
                                                >
                                                    <FaTrash
                                                        size={13}
                                                        aria-hidden="true"
                                                    />
                                                    <span>Delete</span>
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : notes.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
                    No notes found in the system.
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {notes.map((note) => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onEdit={(selected) => {
                                setEditNoteError("");
                                setEditingNote(selected);
                            }}
                            onDelete={(selected) => setDeletingNote(selected)}
                        />
                    ))}
                </div>
            )}

            {/* Delete User Confirmation Modal */}
            <Modal
                isOpen={Boolean(deletingUser)}
                onClose={() => !deleteUserLoading && setDeletingUser(null)}
                title="Delete User Account"
                size="sm"
                closeOnBackdrop={!deleteUserLoading}
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                        Permanently delete{" "}
                        <span className="font-semibold text-gray-800">
                            {deletingUser?.email}
                        </span>
                        ? All notes owned by this user will also be deleted.
                    </p>

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => setDeletingUser(null)}
                            disabled={deleteUserLoading}
                            className="w-full sm:w-auto"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            loading={deleteUserLoading}
                            loadingText="Deleting..."
                            onClick={handleConfirmDeleteUser}
                            className="w-full sm:w-auto"
                        >
                            Delete User
                        </Button>
                    </div>
                </div>
            </Modal>

            {/* Edit Note Modal */}
            <Modal
                isOpen={Boolean(editingNote)}
                onClose={() => !editNoteLoading && setEditingNote(null)}
                title="Edit Note (Admin)"
                size="lg"
                closeOnBackdrop={!editNoteLoading}
            >
                {editingNote && (
                    <NoteForm
                        key={editingNote.id}
                        initialValues={{
                            title: editingNote.title,
                            content: editingNote.content,
                        }}
                        onSubmit={handleUpdateNote}
                        onCancel={() => setEditingNote(null)}
                        submitLabel="Update Note"
                        loading={editNoteLoading}
                        serverError={editNoteError}
                    />
                )}
            </Modal>

            {/* Delete Note Confirmation Modal */}
            <Modal
                isOpen={Boolean(deletingNote)}
                onClose={() => !deleteNoteLoading && setDeletingNote(null)}
                title="Delete Note"
                size="sm"
                closeOnBackdrop={!deleteNoteLoading}
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                        Permanently delete{" "}
                        <span className="font-semibold text-gray-800">
                            &ldquo;{deletingNote?.title}&rdquo;
                        </span>
                        ?
                    </p>

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => setDeletingNote(null)}
                            disabled={deleteNoteLoading}
                            className="w-full sm:w-auto"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            loading={deleteNoteLoading}
                            loadingText="Deleting..."
                            onClick={handleConfirmDeleteNote}
                            className="w-full sm:w-auto"
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AdminDashboard;
