/**
 * Notes Controller
 * 
 * Handles incoming HTTP requests for personal notes management (CRUD),
 * validates request payloads, and delegates operations to notes services.
 */
import { 
    createNoteService, 
    readAllNotesService, 
    readNoteByUserIdService,
    readNoteByNoteIdService,
    updateNoteService,
    deleteNoteByIdService
} from "../service/notes.service.js";

/**
 * Controller to create a new note for the authenticated user.
 * 
 * Extracts user ID from the verified JWT payload, validates required title and content,
 * invokes the note creation service, and returns the newly created note record.
 *
 * @param {import('express').Request} req - Express request object containing `{ title, content }` in `req.body` and `req.user`
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} [next] - Express next middleware function
 * @returns {Promise<import('express').Response>}
 */
export const createNotesController = async (req, res, next) => {
    try {
        const { title, content } = req.body || {};

        // Extract user ID from authenticated JWT token payload (stored as `id` in req.user)
        const userId = req.user?.id || req.user?.user_id;

        // Validate required fields
        if (!title || !content || !title.trim() || !content.trim()) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required."
            });
        }

        // Delegate note creation to the service layer
        const note = await createNoteService({
            title: title.trim(),
            content: content.trim(),
            user_id: userId
        });

        // Return 201 Created with the new note data
        return res.status(201).json({
            success: true,
            message: "Note created successfully.",
            data: note
        });

    } catch (error) {
        console.error("createNotesController error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};

/**
 * Controller to retrieve all notes across all users (Administrative access only).
 * 
 * Invokes the notes service layer to fetch all stored notes,
 * and returns the dataset alongside a total item count.
 *
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} [next] - Express next middleware function
 * @returns {Promise<import('express').Response>}
 */
export const readAllNotesController = async (req, res, next) => {
    try {
        // Fetch all note records from the service layer
        const notes = await readAllNotesService();

        // Return successful response including data payload and count
        return res.status(200).json({
            success: true,
            message: "Notes fetched successfully.",
            count: notes ? notes.length : 0,
            data: notes || []
        });

    } catch (error) {
        console.error("readAllNotesController error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};

// Shared UUID validation pattern for route parameter checks
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Controller to retrieve all notes belonging to a specific user.
 * 
 * Enforces ownership validation: users may only view their own notes,
 * while administrators are permitted to view any user's notes.
 *
 * @param {import('express').Request} req - Express request object (contains `req.params.userId` and `req.user`)
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} [next] - Express next middleware function
 * @returns {Promise<import('express').Response>}
 */
export const readNoteByUserIdController = async (req, res, next) => {
    try {
        const { userId } = req.params;

        // Validate that the userId param is formatted as a valid UUID
        if (!userId || !UUID_REGEX.test(userId.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid user UUID format."
            });
        }

        // Ownership & RBAC check: only the account owner or an admin can access these notes
        const authenticatedUserId = req.user?.id || req.user?.userId;
        if (userId.trim() !== authenticatedUserId && req.user?.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Forbidden: You are not authorized to view this user's notes."
            });
        }

        // Delegate fetching to the service layer
        const notes = await readNoteByUserIdService(userId.trim());

        // Return successful response with notes list and count
        return res.status(200).json({
            success: true,
            message: "Notes successfully fetched.",
            count: notes ? notes.length : 0,
            data: notes || []
        });

    } catch (error) {
        console.error("readNoteByUserIdController error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};

/**
 * Controller to retrieve a single note by its unique ID.
 * 
 * Validates the UUID parameter, fetches the note from the service layer,
 * and verifies that the requester is either the note owner or an administrator.
 *
 * @param {import('express').Request} req - Express request object (contains `req.params.noteId` and `req.user`)
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} [next] - Express next middleware function
 * @returns {Promise<import('express').Response>}
 */
export const readNoteByNoteIdController = async (req, res, next) => {
    try {
        const { noteId } = req.params;

        // Validate that the noteId param is formatted as a valid UUID
        if (!noteId || !UUID_REGEX.test(noteId.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid note UUID format."
            });
        }

        // Fetch the note record from the service layer
        const note = await readNoteByNoteIdService(noteId.trim());

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        // Ownership & RBAC check: only the note owner or an admin can view this note
        const authenticatedUserId = req.user?.id || req.user?.userId;
        if (note.user_id !== authenticatedUserId && req.user?.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Forbidden: You are not authorized to view this note."
            });
        }

        // Return successful response with note data
        return res.status(200).json({
            success: true,
            message: "Note successfully fetched.",
            data: note
        });
    } catch (error) {
        console.error("readNoteByNoteIdController error:", error);

        const statusCode = error.statusCode || (error.message === "Note not found." ? 404 : 500);
        return res.status(statusCode).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};

/**
 * Controller to update an existing note by its unique ID (Partial Update).
 * 
 * Validates the UUID parameter and request payload, checks note existence,
 * verifies ownership (owner or admin), and delegates partial updates (`title`, `content`)
 * to the service layer.
 *
 * @param {import('express').Request} req - Express request object (`req.params.noteId`, `req.body`, and `req.user`)
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} [next] - Express next middleware function
 * @returns {Promise<import('express').Response>}
 */
export const updateNoteController = async (req, res, next) => {
    try {
        const { noteId } = req.params;
        // Support both direct body `{ title, content }` and nested `{ updates: { title, content } }`
        const updates = req.body?.updates || req.body;

        // Validate that the noteId param is formatted as a valid UUID
        if (!noteId || !UUID_REGEX.test(noteId.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid note UUID format."
            });
        }

        // Validate that at least one updatable field is present before querying the DB
        if (!updates || typeof updates !== "object" || (updates.title === undefined && updates.content === undefined)) {
            return res.status(400).json({
                success: false,
                message: "At least one field (title or content) must be provided to update."
            });
        }

        // Fetch the existing note record from the service layer
        const noteToUpdate = await readNoteByNoteIdService(noteId.trim());

        if (!noteToUpdate) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        // Ownership & RBAC check: only the note owner or an admin can update this note
        const authenticatedUserId = req.user?.id || req.user?.userId;
        if (noteToUpdate.user_id !== authenticatedUserId && req.user?.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Forbidden: You are not authorized to update this note."
            });
        }

        // Delegate partial update to the service layer
        const note = await updateNoteService(noteId.trim(), updates);

        // Return 200 OK with the updated note record
        return res.status(200).json({
            success: true,
            message: "Note successfully updated.",
            data: note
        });
    } catch (error) {
        console.error("updateNoteController error:", error);

        const statusCode = error.statusCode || (error.message === "Note not found." ? 404 : 500);
        return res.status(statusCode).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};

/**
 * Controller to permanently delete a note by its unique ID.
 * 
 * Validates the UUID parameter, verifies the note exists, enforces ownership
 * (only the note owner or an admin may delete it), and delegates deletion to the service layer.
 *
 * @param {import('express').Request} req - Express request object (contains `req.params.noteId` and `req.user`)
 * @param {import('express').Response} res - Express response object
 * @param {import('express').NextFunction} [next] - Express next middleware function
 * @returns {Promise<import('express').Response>}
 */
export const deleteNoteByNoteIdController = async (req, res, next) => {
    try {
        const { noteId } = req.params;

        // Validate that the noteId param is formatted as a valid UUID
        if (!noteId || !UUID_REGEX.test(noteId.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid note UUID format."
            });
        }

        // Fetch the existing note record from the service layer
        const noteToDelete = await readNoteByNoteIdService(noteId.trim());

        if (!noteToDelete) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        // Ownership & RBAC check: only the note owner or an admin can delete this note
        const authenticatedUserId = req.user?.id || req.user?.userId;
        if (noteToDelete.user_id !== authenticatedUserId && req.user?.role !== "ADMIN") {
            return res.status(403).json({
                success: false,
                message: "Forbidden: You are not authorized to delete this note."
            });
        }

        // Delegate deletion to the service layer and verify a row was removed
        const result = await deleteNoteByIdService(noteId.trim());
        const isDeleted = typeof result === "object" && result !== null
            ? result.affectedRows > 0
            : Boolean(result);

        if (!isDeleted) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        // Return 200 OK confirming deletion
        return res.status(200).json({
            success: true,
            message: "Note successfully deleted."
        });
    } catch (error) {
        console.error("deleteNoteByNoteIdController error:", error);

        const statusCode = error.statusCode || (error.message === "Note not found." ? 404 : 500);
        return res.status(statusCode).json({
            success: false,
            message: error.message || "Internal server error"
        });
    }
};