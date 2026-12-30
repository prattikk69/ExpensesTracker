import { request } from "./client";

export const getMe = () => request("/api/auth/me");
export const signup = (body) => request("/api/auth/signup", { method: "POST", body });
export const login = (body) => request("/api/auth/login", { method: "POST", body });
export const logout = () => request("/api/auth/logout", { method: "POST" });
