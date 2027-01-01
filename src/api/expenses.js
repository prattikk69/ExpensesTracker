import { request } from "./client";

// MongoDB sends _id
const normalize = (e) => ({ ...e, id: e._id, amount: Number(e.amount) });

export async function getExpenses({ from, to, signal }) {
  const query = new URLSearchParams({ from: from.toISOString(), to: to.toISOString() });
  const data = await request(`/api/expenses?${query}`, { signal });
  return data.expenses.map(normalize);
}

export const createExpense = (body) => request("/api/expenses", { method: "POST", body });
export const updateExpense = (id, body) => request(`/api/expenses/${id}`, { method: "PATCH", body });
export const deleteExpense = (id) => request(`/api/expenses/${id}`, { method: "DELETE" });
