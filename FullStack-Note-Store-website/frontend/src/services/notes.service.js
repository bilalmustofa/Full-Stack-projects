/**
 * Notes API Service
 *
 * Wraps backend `/api/notes` endpoints for CRUD operations and admin note listings.
 */
import api from "./api";

/**
 * Creates a new note (`POST /api/notes/createNotes`).
 *
 * @param {{ title: string, content: string }} payload
 * @returns {Promise<{ success: boolean, message: string, data: object }>}
 */
export const createNote = async ({ title, content }) => {
    const { data } = await api.post("/notes/createNotes", { title, content });
    return data;
};

/**
 * Fetches all notes belonging to a specific user (`GET /api/notes/user/:userId`).
 *
 * @param {string} userId
 * @returns {Promise<{ success: boolean, message: string, count: number, data: Array<object> }>}
 */
export const getNotesByUserId = async (userId) => {
    const { data } = await api.get(`/notes/user/${userId}`);
    return data;
};

/**
 * Fetches a single note by ID (`GET /api/notes/:noteId`).
 *
 * @param {string} noteId
 * @returns {Promise<{ success: boolean, message: string, data: object }>}
 */
export const getNoteById = async (noteId) => {
    const { data } = await api.get(`/notes/${noteId}`);
    return data;
};

/**
 * Partially updates an existing note (`PATCH /api/notes/:noteId`).
 *
 * @param {string} noteId
 * @param {{ title?: string, content?: string }} updates
 * @returns {Promise<{ success: boolean, message: string, data: object }>}
 */
export const updateNoteById = async (noteId, updates) => {
    const { data } = await api.patch(`/notes/${noteId}`, updates);
    return data;
};

/**
 * Permanently deletes a note (`DELETE /api/notes/:noteId`).
 *
 * @param {string} noteId
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const deleteNoteById = async (noteId) => {
    const { data } = await api.delete(`/notes/${noteId}`);
    return data;
};

/**
 * Fetches all notes across all users for administrators (`GET /api/notes/admin/readAllNotes`).
 *
 * @returns {Promise<{ success: boolean, message: string, count: number, data: Array<object> }>}
 */
export const getAllNotesAdmin = async () => {
    const { data } = await api.get("/notes/admin/readAllNotes");
    return data;
};
