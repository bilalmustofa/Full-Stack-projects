/**
 * NotesList Page
 *
 * Displays all notes belonging to the authenticated user with client-side search,
 * quick-edit modal (`PATCH /api/notes/:noteId`), and delete confirmation (`DELETE /api/notes/:noteId`).
 */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import {
    deleteNoteById,
    getNotesByUserId,
    updateNoteById,
} from "../../services/notes.service";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import NoteCard from "../../components/notes/NoteCard";
import NoteForm from "../../components/notes/NoteForm";

/**
 * Renders the user's notes management page.
 *
 * @returns {import('react').JSX.Element}
 */
const NotesList = () => {
    const { user } = useAuth();

    const [notes, setNotes] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [pageError, setPageError] = useState("");

    const [editingNote, setEditingNote] = useState(null);
    const [editLoading, setEditLoading] = useState(false);
    const [editError, setEditError] = useState("");

    const [deletingNote, setDeletingNote] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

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
                    setPageError(
                        err.response?.data?.message || "Failed to load notes."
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

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredNotes = normalizedQuery
        ? notes.filter(
              (note) =>
                  note.title?.toLowerCase().includes(normalizedQuery) ||
                  note.content?.toLowerCase().includes(normalizedQuery)
          )
        : notes;

    const handleUpdateSubmit = async (updates) => {
        if (!editingNote) return;

        setEditLoading(true);
        setEditError("");

        try {
            const res = await updateNoteById(editingNote.id, updates);
            const updatedNote = res.data;

            setNotes((prev) =>
                prev.map((item) =>
                    item.id === editingNote.id ? updatedNote : item
                )
            );
            setEditingNote(null);
        } catch (err) {
            setEditError(
                err.response?.data?.message || "Failed to update note."
            );
        } finally {
            setEditLoading(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!deletingNote) return;

        setDeleteLoading(true);
        try {
            await deleteNoteById(deletingNote.id);
            setNotes((prev) =>
                prev.filter((item) => item.id !== deletingNote.id)
            );
            setDeletingNote(null);
        } catch (err) {
            setPageError(
                err.response?.data?.message || "Failed to delete note."
            );
            setDeletingNote(null);
        } finally {
            setDeleteLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header & Search */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                        My Notes
                    </h1>
                    <p className="text-sm text-gray-500">
                        {notes.length} {notes.length === 1 ? "note" : "notes"}{" "}
                        saved
                    </p>
                </div>

                <Link
                    to="/notes/create"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full sm:w-auto"
                >
                    <FaPlus aria-hidden="true" />
                    <span>Create Note</span>
                </Link>
            </div>

            {notes.length > 0 && (
                <div className="max-w-md">
                    <Input
                        name="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search notes by title or content..."
                        aria-label="Search notes"
                    />
                </div>
            )}

            {pageError && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    {pageError}
                </div>
            )}

            {loading ? (
                <Loader message="Loading your notes..." />
            ) : filteredNotes.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
                    <p className="text-gray-600">
                        {normalizedQuery
                            ? "No notes match your search."
                            : "You don't have any notes yet."}
                    </p>
                    {!normalizedQuery && (
                        <Link
                            to="/notes/create"
                            className="mt-3 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Create your first note
                        </Link>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    {filteredNotes.map((note) => (
                        <NoteCard
                            key={note.id}
                            note={note}
                            onEdit={(selected) => {
                                setEditError("");
                                setEditingNote(selected);
                            }}
                            onDelete={(selected) => setDeletingNote(selected)}
                        />
                    ))}
                </div>
            )}

            {/* Edit Note Modal */}
            <Modal
                isOpen={Boolean(editingNote)}
                onClose={() => !editLoading && setEditingNote(null)}
                title="Edit Note"
                size="lg"
                closeOnBackdrop={!editLoading}
            >
                {editingNote && (
                    <NoteForm
                        key={editingNote.id}
                        initialValues={{
                            title: editingNote.title,
                            content: editingNote.content,
                        }}
                        onSubmit={handleUpdateSubmit}
                        onCancel={() => setEditingNote(null)}
                        submitLabel="Update Note"
                        loading={editLoading}
                        serverError={editError}
                    />
                )}
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={Boolean(deletingNote)}
                onClose={() => !deleteLoading && setDeletingNote(null)}
                title="Delete Note"
                size="sm"
                closeOnBackdrop={!deleteLoading}
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                        Are you sure you want to permanently delete{" "}
                        <span className="font-semibold text-gray-800">
                            &ldquo;{deletingNote?.title}&rdquo;
                        </span>
                        ? This action cannot be undone.
                    </p>

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => setDeletingNote(null)}
                            disabled={deleteLoading}
                            className="w-full sm:w-auto"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            loading={deleteLoading}
                            loadingText="Deleting..."
                            onClick={handleConfirmDelete}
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

export default NotesList;
