import { request } from "./client";

export const sendMessage = (body) => request("/api/contact", { method: "POST", body });
