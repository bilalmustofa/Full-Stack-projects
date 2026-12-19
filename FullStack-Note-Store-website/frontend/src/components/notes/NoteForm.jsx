/**
 * NoteForm Component
 *
 * Reusable form for creating and editing notes with validation feedback,
 * responsive textarea sizing, and submit state handling.
 */
import { useId, useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";

/**
 * Renders a controlled note creation/editing form.
 *
 * @param {object} props
 * @param {{ title?: string, content?: string }} [props.initialValues] - Initial form values
 * @param {(values: { title: string, content: string }) => Promise<void> | void} props.onSubmit - Submit handler receiving trimmed values
 * @param {() => void} [props.onCancel] - Optional cancel callback
 * @param {string} [props.submitLabel="Save Note"] - Text for the submit button
 * @param {boolean} [props.loading=false] - Disables inputs while saving
 * @param {string} [props.serverError=""] - Optional server error banner text
 * @returns {import('react').JSX.Element}
 */
const NoteForm = ({
    initialValues = { title: "", content: "" },
    onSubmit,
    onCancel,
    submitLabel = "Save Note",
    loading = false,
    serverError = "",
}) => {
    const contentId = useId();
    const contentErrorId = `${contentId}-error`;

    const [title, setTitle] = useState(initialValues?.title ?? "");
    const [content, setContent] = useState(initialValues?.content ?? "");
    const [errors, setErrors] = useState({});

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = {};
        if (!title.trim()) {
            validationErrors.title = "Title is required.";
        }
        if (!content.trim()) {
            validationErrors.content = "Content is required.";
        }

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors({});
        await onSubmit({
            title: title.trim(),
            content: content.trim(),
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {serverError && (
                <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                    {serverError}
                </div>
            )}

            <Input
                label="Note Title"
                name="title"
                value={title}
                onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) {
                        setErrors((prev) => ({ ...prev, title: undefined }));
                    }
                }}
                placeholder="Enter a concise title..."
                maxLength={255}
                error={errors.title}
                disabled={loading}
                required
            />

            <div className="w-full flex flex-col gap-1.5">
                <label
                    htmlFor={contentId}
                    className="text-sm font-medium text-gray-700"
                >
                    Content
                    <span className="text-red-500 ml-1" aria-hidden="true">
                        *
                    </span>
                </label>

                <textarea
                    id={contentId}
                    name="content"
                    rows={6}
                    value={content}
                    onChange={(e) => {
                        setContent(e.target.value);
                        if (errors.content) {
                            setErrors((prev) => ({ ...prev, content: undefined }));
                        }
                    }}
                    placeholder="Write your note content here..."
                    disabled={loading}
                    required
                    aria-invalid={Boolean(errors.content)}
                    aria-describedby={errors.content ? contentErrorId : undefined}
                    className={`w-full rounded-lg border px-4 py-2.5 outline-none transition focus:ring-2 resize-y disabled:bg-gray-100 disabled:cursor-not-allowed ${
                        errors.content
                            ? "border-red-500 focus:border-red-500 focus:ring-red-100"
                            : "border-gray-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                />

                {errors.content && (
                    <p
                        id={contentErrorId}
                        role="alert"
                        className="text-sm text-red-500"
                    >
                        {errors.content}
                    </p>
                )}
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
                {onCancel && (
                    <Button
                        variant="secondary"
                        onClick={onCancel}
                        disabled={loading}
                        className="w-full sm:w-auto"
                    >
                        Cancel
                    </Button>
                )}

                <Button
                    type="submit"
                    loading={loading}
                    loadingText="Saving..."
                    className="w-full sm:w-auto"
                >
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
};

export default NoteForm;
