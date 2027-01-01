import { request } from "./client";

export const getStats = () => request("/api/admin/stats");
export const getUsers = () => request("/api/admin/users");
export const updateUser = (id, body) => request(`/api/admin/users/${id}`, { method: "PATCH", body });
export const deleteUser = (id) => request(`/api/admin/users/${id}`, { method: "DELETE" });
export const getMessages = () => request("/api/admin/messages");
export const deleteMessage = (id) => request(`/api/admin/messages/${id}`, { method: "DELETE" });
export const addCategory = (body) => request("/api/admin/categories", { method: "POST", body });
export const removeCategory = (id) => request(`/api/admin/categories/${id}`, { method: "DELETE" });
export const addAnnouncement = (body) => request("/api/admin/announcements", { method: "POST", body });
export const removeAnnouncement = (id) => request(`/api/admin/announcements/${id}`, { method: "DELETE" });
