/**
 * CreateNote Page
 *
 * Allows authenticated users to create a new personal note via `/api/notes/createNotes`.
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import NoteForm from "../../components/notes/NoteForm";
import { createNote } from "../../services/notes.service";

/**
 * Renders the Create Note page.
 *
 * @returns {import('react').JSX.Element}
 */
const CreateNote = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [serverError, setServerError] = useState("");

    const handleCreate = async ({ title, content }) => {
        setLoading(true);
        setServerError("");

        try {
            const res = await createNote({ title, content });
            const createdId = res?.data?.id;
            navigate(createdId ? `/notes/${createdId}` : "/notes", {
                replace: true,
            });
        } catch (error) {
            setServerError(
                error.response?.data?.message ||
                    "Failed to create note. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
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
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-1">
                    Create New Note
                </h1>
                <p className="text-sm text-gray-500 mb-6">
                    Save a personal note, idea, or reminder.
                </p>

                <NoteForm
                    onSubmit={handleCreate}
                    onCancel={() => navigate("/notes")}
                    submitLabel="Create Note"
                    loading={loading}
                    serverError={serverError}
                />
            </div>
        </div>
    );
};

export default CreateNote;
