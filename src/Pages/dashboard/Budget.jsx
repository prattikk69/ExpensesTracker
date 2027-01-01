import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Bell } from "lucide-react";
import { Bar, Ring } from "../../components/Meter";
import { useFeedback } from "../../feedback/useFeedback";
import { alertText, budgetAlerts, formatRs, level, LEVEL_COLOR, sum, totalsByCategory } from "../../utils/money";

const inputClass = "h-10 w-full min-w-0 rounded-lg px-3 text-base sm:text-sm";

function DailyChart({ month, entries }) {
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const totals = Array(days).fill(0);
  entries.forEach((e) => (totals[new Date(e.createdAt).getDate() - 1] += e.amount));
  const max = Math.max(...totals, 1);
  return (
    <section className="card p-5">
      <h2 className="heading text-lg font-bold">Day by day</h2>
      <div className="mt-4 flex h-32 items-end gap-px sm:gap-1" role="img" aria-label="Spending for each day of the month">
        {totals.map((t, i) => (
          <div key={i} title={`Day ${i + 1}: ${formatRs(t)}`} className="rise flex-1 rounded-t bg-(--color-primary)" style={{ height: `${Math.max((t / max) * 100, 2)}%`, opacity: t ? 1 : 0.2 }} />
        ))}
      </div>
      <p className="mt-2 flex justify-between text-xs text-(--color-text-secondary)"><span>1</span><span>{days}</span></p>
    </section>
  );
}

export default function Budget() {
  const { month, isCurrentMonth, entries, categories, budget, onBudget } = useOutletContext();
  const { notify } = useFeedback();
  const [monthly, setMonthly] = useState(budget.monthly || "");
  const [alertAt, setAlertAt] = useState(budget.alertAt);
  const [limits, setLimits] = useState(() => Object.fromEntries(budget.categories.map((c) => [c.category, c.limit])));
  const [isSaving, setIsSaving] = useState(false);
  const [permission, setPermission] = useState(window.Notification?.permission);

  const total = sum(entries);
  const byCategory = totalsByCategory(entries);
  const state = level(total, budget.monthly, budget.alertAt);
  const alerts = budgetAlerts(budget, entries);
  const daysLeft = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate() - new Date().getDate() + 1;
  const names = [...new Set([...categories.map((c) => c.name), ...Object.keys(byCategory)])];

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onBudget({
        monthly: Number(monthly) || 0,
        alertAt,
        categories: categories.map(({ name }) => ({ category: name, limit: Number(limits[name]) || 0 })),
      });
      notify("Budget saved");
    } catch (error) {
      notify(error.message, "error");
    }
    setIsSaving(false);
  }

  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      <div className="space-y-5">
        <section className="card p-5 text-center">
          <Ring spent={total} limit={budget.monthly} state={state} />
          <p className="mt-3 font-bold">{formatRs(total)} spent{budget.monthly ? ` of ${formatRs(budget.monthly)}` : ""}</p>
          {budget.monthly > 0 && isCurrentMonth && (
            <p className="mt-1 text-sm text-(--color-text-secondary)">
              {total < budget.monthly
                ? `You can spend about ${formatRs(Math.floor((budget.monthly - total) / daysLeft))} a day for ${daysLeft} more ${daysLeft === 1 ? "day" : "days"}.`
                : "Nothing left in this month's budget."}
            </p>
          )}
          {!isCurrentMonth && <p className="mt-1 text-xs text-(--color-text-secondary)">Compared with your current limits.</p>}
          {alerts.map((a) => (
            <p key={a.name} className="mt-2 text-sm font-semibold" style={{ color: LEVEL_COLOR[a.level] }}>{alertText(a)}</p>
          ))}
        </section>

        <section className="card space-y-3 p-5">
          <h2 className="heading text-lg font-bold">By category</h2>
          {names.map((name) => {
            const limit = budget.categories.find((c) => c.category === name)?.limit;
            const spent = byCategory[name] ?? 0;
            return (
              <div key={name}>
                <p className="mb-1 flex justify-between gap-2 text-xs">
                  <span className="font-semibold">{name}</span>
                  <span className="text-(--color-text-secondary)">{formatRs(spent)}{limit ? ` / ${formatRs(limit)}` : ""}</span>
                </p>
                <Bar value={spent} max={limit || total} label={name} color={LEVEL_COLOR[level(spent, limit, budget.alertAt)]} />
              </div>
            );
          })}
        </section>
      </div>

      <div className="space-y-5">
        <form onSubmit={handleSubmit} className="card p-5">
          <h2 className="heading text-lg font-bold">Your limits</h2>
          <p className="text-sm text-(--color-text-secondary)">Leave a box empty for no limit.</p>
          <label htmlFor="monthly" className="mt-4 mb-1 block text-xs">Monthly budget (Rs.)</label>
          <input id="monthly" type="number" min="0" step="0.01" inputMode="decimal" value={monthly} onChange={(e) => setMonthly(e.target.value)} className={inputClass} />
          <label htmlFor="alertAt" className="mt-4 mb-1 block text-xs">Warn me at {alertAt}% of a limit</label>
          <input id="alertAt" type="range" min="50" max="100" step="5" value={alertAt} onChange={(e) => setAlertAt(Number(e.target.value))} className="w-full accent-(--color-primary)" />
          <details className="mt-4">
            <summary className="cursor-pointer text-sm font-semibold">Limits per category</summary>
            {categories.map(({ name }) => (
              <label key={name} className="mt-2 grid grid-cols-[1fr_8rem] items-center gap-3 text-sm">
                {name}
                <input type="number" min="0" step="0.01" inputMode="decimal" value={limits[name] ?? ""} onChange={(e) => setLimits({ ...limits, [name]: e.target.value })} className={inputClass} />
              </label>
            ))}
          </details>
          <button type="submit" disabled={isSaving} className="mt-5 h-11 w-full cursor-pointer rounded-lg text-sm font-semibold disabled:opacity-60">
            {isSaving ? "Saving..." : "Save budget"}
          </button>
          {permission === "default" && (
            <button type="button" className="chip mt-3 inline-flex! cursor-pointer items-center gap-2" onClick={() => Notification.requestPermission().then(setPermission)}>
              <Bell size={14} /> Also send browser notifications
            </button>
          )}
          {permission === "granted" && <p className="mt-3 text-xs text-(--color-text-secondary)">Browser notifications are on.</p>}
        </form>
        <DailyChart month={month} entries={entries} />
      </div>
    </div>
  );
}
