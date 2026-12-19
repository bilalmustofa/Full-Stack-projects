/**
 * NoteCard Component
 *
 * Responsive summary card displaying a note's title, content snippet,
 * formatted timestamp, and quick view/edit/delete actions.
 */
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import Button from "../common/Button";

/**
 * Formats an ISO timestamp string into a readable local date.
 *
 * @param {string} dateString
 * @returns {string}
 */
const formatDate = (dateString) => {
    if (!dateString) return "";
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

/**
 * Renders a single note card.
 *
 * @param {object} props
 * @param {{ id: string, title: string, content: string, updated_at?: string, created_at?: string, author_email?: string }} props.note
 * @param {(note: object) => void} [props.onEdit] - Optional callback to open quick-edit modal
 * @param {(note: object) => void} [props.onDelete] - Optional callback to trigger delete confirmation
 * @returns {import('react').JSX.Element}
 */
const NoteCard = ({ note, onEdit, onDelete }) => {
    const displayDate = formatDate(note.updated_at || note.created_at);

    return (
        <article className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 shadow-xs transition hover:shadow-md">
            <div>
                <div className="flex items-start justify-between gap-2">
                    <Link
                        to={`/notes/${note.id}`}
                        className="text-base sm:text-lg font-semibold text-gray-800 hover:text-blue-600 line-clamp-1 focus:outline-none focus:underline"
                    >
                        {note.title}
                    </Link>
                </div>

                {note.author_email && (
                    <p className="mt-1 text-xs font-medium text-blue-600 truncate">
                        Author: {note.author_email}
                    </p>
                )}

                <p className="mt-2 text-sm text-gray-600 line-clamp-3 whitespace-pre-line">
                    {note.content}
                </p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                <span className="text-xs text-gray-400">
                    {displayDate || "Just now"}
                </span>

                <div className="flex items-center gap-1">
                    <Link
                        to={`/notes/${note.id}`}
                        className="inline-flex items-center justify-center p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="View note"
                        aria-label={`View ${note.title}`}
                    >
                        <FaEye size={15} aria-hidden="true" />
                    </Link>

                    {onEdit && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => onEdit(note)}
                            className="text-gray-500 hover:text-blue-600 hover:bg-blue-50 text-sm"
                            title="Edit note"
                            aria-label={`Edit ${note.title}`}
                        >
                            <FaEdit size={15} aria-hidden="true" />
                        </Button>
                    )}

                    {onDelete && (
                        <Button
                            variant="dangerGhost"
                            size="icon"
                            onClick={() => onDelete(note)}
                            className="text-sm"
                            title="Delete note"
                            aria-label={`Delete ${note.title}`}
                        >
                            <FaTrash size={14} aria-hidden="true" />
                        </Button>
                    )}
                </div>
            </div>
        </article>
    );
};

export default NoteCard;
