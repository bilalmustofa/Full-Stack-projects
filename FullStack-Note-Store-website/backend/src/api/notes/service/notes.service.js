/**
 * Notes Service
 * 
 * Handles business logic, database queries, and data mapping for personal notes.
 */
import crypto from "crypto";
import { safeExecute } from "../../../../db/config.js";

/**
 * Creates a new personal note in the database.
 * 
 * Generates a unique UUID for the note, persists it with user ownership,
 * and retrieves the created note record with database timestamps.
 *
 * @param {object} params
 * @param {string} params.title - Title of the note
 * @param {string} params.content - Body text of the note
 * @param {string} params.user_id - UUID of the owning user
 * @returns {Promise<object>} The newly created note record
 */

export const createNoteService = async ({ title, content, user_id }) => {
    // Generate a unique UUID for the note
    const noteId = crypto.randomUUID();

    const insertSql = "INSERT INTO notes (id, title, content, user_id) VALUES (?, ?, ?, ?)";
    await safeExecute(insertSql, [noteId, title, content, user_id]);

    // Retrieve the newly created record with database timestamps
    const [createdNote] = await safeExecute(
        "SELECT id, title, content, user_id, created_at, updated_at FROM notes WHERE id = ? LIMIT 1",
        [noteId]
    );

    return createdNote;
};

/**
 * Retrieves all notes across all users from the database (Administrative lookup).
 * 
 * Joins the users table to include author details (email) alongside note content,
 * ordered chronologically with the most recently created notes first.
 *
 * @returns {Promise<Array<object>>} List of all note records with author email
 */
export const readAllNotesService = async () => {
    // Select notes with author details, ordered newest first
    const sql = `
        SELECT 
            notes.id,
            notes.title,
            notes.content,
            notes.user_id,
            users.email AS author_email,
            notes.created_at,
            notes.updated_at
        FROM notes
        LEFT JOIN users ON notes.user_id = users.id
        ORDER BY notes.created_at DESC
    `;

    // Retrieve all notes with author details
    const result = await safeExecute(sql);

    return result || [];
};

/**
 * Retrieves all notes belonging to a specific user by their user ID.
 * 
 * Fetches user-specific note records ordered chronologically with the newest notes first.
 *
 * @param {string} userId - UUID of the user whose notes are being queried
 * @returns {Promise<Array<object>>} List of note records belonging to the user
 */
export const readNoteByUserIdService = async (userId) => {
    const sql = `
        SELECT 
            id, 
            title, 
            content, 
            user_id, 
            created_at, 
            updated_at 
        FROM notes 
        WHERE user_id = ? 
        ORDER BY created_at DESC
    `;

    // Retrieve notes of specific user
    const result = await safeExecute(sql, [userId]);
    return result || [];
};

/**
 * Retrieves a single note by its unique ID.
 * 
 * Queries the database for the matching note record and throws a 404 error
 * if no matching note exists.
 *
 * @param {string} noteId - UUID of the note to retrieve
 * @returns {Promise<object>} The matching note record
 * @throws {Error} 404 error if the note does not exist
 */
export const readNoteByNoteIdService = async (noteId) => {
    const sql = `
        SELECT 
            id, 
            title, 
            content, 
            user_id, 
            created_at, 
            updated_at 
        FROM notes 
        WHERE id = ? 
        LIMIT 1
    `;

    const [note] = await safeExecute(sql, [noteId]);
    return note;
};

/**
 * Partially updates an existing note's title and/or content in the database.
 * 
 * Dynamically builds a parameterized `UPDATE` statement from whitelisted fields
 * (`title`, `content`), persists the changes, and returns the updated note record.
 *
 * @param {string} noteId - UUID of the note to update
 * @param {object} updates - Object containing the fields to update
 * @param {string} [updates.title] - Updated note title
 * @param {string} [updates.content] - Updated note content
 * @returns {Promise<object>} The updated note record
 * @throws {Error} 400 error if no valid fields are provided or values are empty
 * @throws {Error} 404 error if the note does not exist
 */
export const updateNoteService = async (noteId, updates) => {
    if (!updates || typeof updates !== "object") {
        const error = new Error("Update payload must be a valid object.");
        error.statusCode = 400;
        throw error;
    }

    // Whitelist updatable columns to prevent modifying protected fields (e.g., id, user_id)
    const allowedFields = ["title", "content"];
    const fieldsToUpdate = [];
    const values = [];

    for (const field of allowedFields) {
        if (updates[field] !== undefined) {
            if (typeof updates[field] !== "string" || !updates[field].trim()) {
                const error = new Error(`${field} cannot be empty.`);
                error.statusCode = 400;
                throw error;
            }
            fieldsToUpdate.push(`${field} = ?`);
            values.push(updates[field].trim());
        }
    }

    if (fieldsToUpdate.length === 0) {
        const error = new Error("At least one valid field (title or content) must be provided for update.");
        error.statusCode = 400;
        throw error;
    }

    const sql = `UPDATE notes SET ${fieldsToUpdate.join(", ")} WHERE id = ?`;
    const result = await safeExecute(sql, [...values, noteId]);

    if (!result || result.affectedRows === 0) {
        const error = new Error("Note not found.");
        error.statusCode = 404;
        throw error;
    }

    // Retrieve and return the updated note record with refreshed updated_at timestamp
    const [updatedNote] = await safeExecute(
        "SELECT id, title, content, user_id, created_at, updated_at FROM notes WHERE id = ? LIMIT 1",
        [noteId]
    );

    return updatedNote;
};

/**
 * Permanently deletes a note from the database by its unique ID.
 * 
 * Executes a parameterized `DELETE` statement and returns whether
 * a matching note record was found and removed.
 *
 * @param {string} noteId - UUID of the note to delete
 * @returns {Promise<boolean>} Resolves to `true` if the note was deleted, or `false` if not found
 */
export const deleteNoteByIdService = async (noteId) => {
    const sql = "DELETE FROM notes WHERE id = ?";

    const result = await safeExecute(sql, [noteId]);

    // Return clean boolean indicating whether a row was actually deleted
    return Boolean(result && result.affectedRows > 0);
};