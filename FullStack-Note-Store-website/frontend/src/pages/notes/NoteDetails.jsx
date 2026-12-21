/**
 * NoteDetails Page
 *
 * Displays a single note by ID (`GET /api/notes/:noteId`) with inline editing
 * (`PATCH /api/notes/:noteId`) and delete confirmation (`DELETE /api/notes/:noteId`).
 */
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaEdit, FaTrash } from "react-icons/fa";
import {
    deleteNoteById,
    getNoteById,
    updateNoteById,
} from "../../services/notes.service";
import Button from "../../components/common/Button";
import Loader from "../../components/common/Loader";
import Modal from "../../components/common/Modal";
import NoteForm from "../../components/notes/NoteForm";

/**
 * Formats a timestamp into a readable date and time string.
 *
 * @param {string} dateString
 * @returns {string}
 */
const formatDateTime = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

/**
 * Renders the single-note detail and edit page.
 *
 * @returns {import('react').JSX.Element}
 */
const NoteDetails = () => {
    const { noteId } = useParams();
    const navigate = useNavigate();

    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState("");

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchNote = async () => {
            try {
                const res = await getNoteById(noteId);
                if (isMounted) {
                    setNote(res.data || null);
                }
            } catch (err) {
                if (isMounted) {
                    setError(
                        err.response?.data?.message || "Failed to load note."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchNote();
        return () => {
            isMounted = false;
        };
    }, [noteId]);

    const handleUpdate = async (updates) => {
        setSaving(true);
        setSaveError("");

        try {
            const res = await updateNoteById(noteId, updates);
            setNote(res.data);
            setIsEditing(false);
        } catch (err) {
            setSaveError(
                err.response?.data?.message || "Failed to update note."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await deleteNoteById(noteId);
            navigate("/notes", { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || "Failed to delete note.");
            setIsDeleteOpen(false);
            setDeleting(false);
        }
    };

    if (loading) {
        return <Loader message="Loading note..." />;
    }

    if (error || !note) {
        return (
            <div className="max-w-2xl mx-auto space-y-4">
                <Link
                    to="/notes"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
                >
                    <FaArrowLeft aria-hidden="true" />
                    <span>Back to My Notes</span>
                </Link>

                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700"
                >
                    {error || "Note not found."}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div>
                <Link
                    to="/notes"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600"
                >
                    <FaArrowLeft aria-hidden="true" />
                    <span>Back to My Notes</span>
                </Link>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-xs">
                {isEditing ? (
                    <>
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6">
                            Edit Note
                        </h1>

                        <NoteForm
                            key={note.id}
                            initialValues={{
                                title: note.title,
                                content: note.content,
                            }}
                            onSubmit={handleUpdate}
                            onCancel={() => {
                                setSaveError("");
                                setIsEditing(false);
                            }}
                            submitLabel="Save Changes"
                            loading={saving}
                            serverError={saveError}
                        />
                    </>
                ) : (
                    <>
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-5 border-b border-gray-100">
                            <div className="min-w-0">
                                <h1 className="text-xl sm:text-2xl font-bold text-gray-800 break-words">
                                    {note.title}
                                </h1>
                                <p className="mt-2 text-xs text-gray-400">
                                    Updated{" "}
                                    {formatDateTime(
                                        note.updated_at || note.created_at
                                    )}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setIsEditing(true)}
                                >
                                    <FaEdit aria-hidden="true" />
                                    <span>Edit</span>
                                </Button>

                                <Button
                                    variant="dangerGhost"
                                    size="sm"
                                    onClick={() => setIsDeleteOpen(true)}
                                >
                                    <FaTrash aria-hidden="true" />
                                    <span>Delete</span>
                                </Button>
                            </div>
                        </div>

                        <div className="mt-6 text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
                            {note.content}
                        </div>
                    </>
                )}
            </div>

            <Modal
                isOpen={isDeleteOpen}
                onClose={() => !deleting && setIsDeleteOpen(false)}
                title="Delete Note"
                size="sm"
                closeOnBackdrop={!deleting}
            >
                <div className="space-y-4">
                    <p className="text-sm text-gray-600">
                        Are you sure you want to delete{" "}
                        <span className="font-semibold text-gray-800">
                            &ldquo;{note.title}&rdquo;
                        </span>
                        ?
                    </p>

                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => setIsDeleteOpen(false)}
                            disabled={deleting}
                            className="w-full sm:w-auto"
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="danger"
                            loading={deleting}
                            loadingText="Deleting..."
                            onClick={handleDelete}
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

export default NoteDetails;
