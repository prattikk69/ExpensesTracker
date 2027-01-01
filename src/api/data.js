import { request } from "./client";

export const getCategories = () => request("/api/categories");
export const getAnnouncements = () => request("/api/announcements");
export const getBudget = () => request("/api/budget");
export const saveBudget = (body) => request("/api/budget", { method: "PUT", body });
