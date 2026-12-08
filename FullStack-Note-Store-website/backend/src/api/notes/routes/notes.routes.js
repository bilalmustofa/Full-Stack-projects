/**
 * Notes Management Routes Module
 * 
 * Defines HTTP route mappings for personal note operations (CRUD).
 * Base Mount Point: `/api/notes` (configured in mainRouter)
 */
import express from "express";
import { authenticateUser } from "../../../middleware/authentication.js";
import { requireAdmin } from "../../../middleware/adminMiddleware.js";
import { 
    createNotesController, 
    readAllNotesController, 
    readNoteByUserIdController,
    readNoteByNoteIdController,
    updateNoteController,
    deleteNoteByNoteIdController
} from "../controller/notes.controller.js";

// Initialize an isolated Express router instance for note endpoints
export const noteRoutes = express.Router();

/**
 * @route   POST /api/notes/createNotes
 * @desc    Create a new personal note for the authenticated user
 * @access  Private (Authenticated users)
 */
noteRoutes.post("/createNotes", authenticateUser, createNotesController);

/**
 * @route   GET /api/notes/admin/readAllNotes
 * @desc    Retrieve all notes across all users (administrative access only)
 * @access  Private (Admin only)
 */
noteRoutes.get("/admin/readAllNotes", authenticateUser, requireAdmin, readAllNotesController);

/**
 * @route   GET /api/notes/user/:userId
 * @desc    Retrieve all notes belonging to a specific user
 * @access  Private (Authenticated users)
 */
noteRoutes.get("/user/:userId", authenticateUser, readNoteByUserIdController);

/**
 * @route   GET /api/notes/:noteId
 * @desc    Retrieve a single note by its ID
 * @access  Private (Authenticated users — Owner)
 */
noteRoutes.get("/:noteId", authenticateUser, readNoteByNoteIdController);

/**
 * @route   PATCH /api/notes/:noteId
 * @desc    Update a note (Partial Update - PATCH)
 * @access  Private (User)
 */ 
noteRoutes.patch("/:noteId", authenticateUser, updateNoteController);

/**
 * @route   DELETE /api/notes/:noteId
 * @desc    Permanently delete a specific note by its ID
 * @access  Private (Authenticated users — Owner)
 */
noteRoutes.delete("/:noteId", authenticateUser, deleteNoteByNoteIdController);


export default noteRoutes;