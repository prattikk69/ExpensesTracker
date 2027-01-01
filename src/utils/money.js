export const sum = (entries) => entries.reduce((total, e) => total + e.amount, 0);

export const totalsByCategory = (entries) =>
  entries.reduce((totals, e) => ({ ...totals, [e.category]: (totals[e.category] ?? 0) + e.amount }), {});

export const formatRs = (n) => `Rs. ${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n)}`;

// "ok" below the alert point, "warn" from there, "over" past the limit
export function level(spent, limit, alertAt) {
  if (!limit) return "none";
  if (spent > limit) return "over";
  return (spent * 100) / limit >= alertAt ? "warn" : "ok";
}

export const LEVEL_COLOR = {
  none: "var(--color-primary)",
  ok: "var(--color-primary)",
  warn: "var(--color-warning)",
  over: "var(--color-expense)",
};

// every limit that is at or past its alert point
export function budgetAlerts(budget, entries) {
  const byCategory = totalsByCategory(entries);
  const limits = [
    { name: "Monthly budget", spent: sum(entries), limit: budget.monthly },
    ...budget.categories.map((c) => ({ name: c.category, spent: byCategory[c.category] ?? 0, limit: c.limit })),
  ];
  return limits
    .map((l) => ({ ...l, level: level(l.spent, l.limit, budget.alertAt) }))
    .filter((l) => l.level === "warn" || l.level === "over");
}

export const alertText = ({ name, spent, limit, level }) =>
  level === "over"
    ? `${name}: over the limit by ${formatRs(spent - limit)}`
    : `${name}: ${Math.floor((spent * 100) / limit)}% used, ${formatRs(limit - spent)} left`;

// quotes every cell and defuses spreadsheet formulas
export function downloadCsv(filename, rows) {
  const cell = (value) => {
    const text = String(value ?? "");
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return `"${safe.replaceAll('"', '""')}"`;
  };
  const blob = new Blob(["\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n")], { type: "text/csv" });
  const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: filename });
  link.click();
  URL.revokeObjectURL(link.href);
}
