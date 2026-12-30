import { request } from "./client";

export const getStats = () => request("/api/admin/stats");
export const getUsers = () => request("/api/admin/users");
export const updateUser = (id, body) => request(`/api/admin/users/${id}`, { method: "PATCH", body });
export const deleteUser = (id) => request(`/api/admin/users/${id}`, { method: "DELETE" });
export const getMessages = () => request("/api/admin/messages");
export const deleteMessage = (id) => request(`/api/admin/messages/${id}`, { method: "DELETE" });
