/**
 * Users API Service (Admin)
 *
 * Wraps backend `/api/users` endpoints for administrative user management.
 */
import api from "./api";

/**
 * Retrieves all registered user accounts (`GET /api/users/admin/user`).
 *
 * @returns {Promise<{ success: boolean, count: number, users: Array<object> }>}
 */
export const getAllUsersAdmin = async () => {
    const { data } = await api.get("/users/admin/user");
    return data;
};

/**
 * Permanently deletes a user account by ID (`DELETE /api/users/admin/user/:userId`).
 *
 * @param {string} userId
 * @returns {Promise<{ success: boolean, message: string }>}
 */
export const deleteUserAdmin = async (userId) => {
    const { data } = await api.delete(`/users/admin/user/${userId}`);
    return data;
};
