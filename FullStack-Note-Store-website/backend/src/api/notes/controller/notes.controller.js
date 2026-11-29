/**
 * Notes Controller
 * 
 * Handles incoming HTTP requests for personal notes management (CRUD),
 * validates request payloads, and delegates operations to notes services.
 */
import { createNoteService, readAllNotesService, readNoteByUserIdService } from "../service/notes.service.js";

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
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        if (!userId || !uuidRegex.test(userId.trim())) {
            return res.status(400).json({
                success: false,
                message: "Invalid user UUID format."
            });
        }

        // Ownership & RBAC check: only the account owner or an admin can access these notes
        const authenticatedUserId = req.user?.id || req.user?.userId;
        if (userId !== authenticatedUserId && req.user?.role !== "ADMIN") {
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