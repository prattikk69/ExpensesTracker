import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { RotateCw } from "lucide-react";
import SummaryCard from "../../components/SummaryCard";
import ExpenseForm from "../../components/ExpenseForm";
import { Bar } from "../../components/Meter";
import { formatRs, level, LEVEL_COLOR, sum, totalsByCategory } from "../../utils/money";

// the things bought most often this month
function usual(entries) {
  const seen = new Map();
  for (const e of entries) {
    const key = e.description.toLowerCase();
    seen.set(key, { entry: e, count: (seen.get(key)?.count ?? 0) + 1 });
  }
  return [...seen.values()].sort((a, b) => b.count - a.count).slice(0, 4).map((s) => s.entry);
}

export default function AddExpense() {
  const { month, isCurrentMonth, entries, categories, budget, onAdd } = useOutletContext();
  const [template, setTemplate] = useState({ id: 0 });
  const total = sum(entries);
  const today = sum(entries.filter((e) => new Date(e.createdAt).toDateString() === new Date().toDateString()));
  const top = Object.entries(totalsByCategory(entries)).sort((a, b) => b[1] - a[1])[0]?.[0];
  const state = level(total, budget.monthly, budget.alertAt);
  const repeats = usual(entries);

  return (
    <div className="grid items-start gap-5 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className="space-y-4">
        <SummaryCard
          label={isCurrentMonth ? "Total spent this month" : `Total spent in ${month.toLocaleDateString("en-US", { month: "long" })}`}
          total={total} count={entries.length} today={isCurrentMonth ? today : null} topCategory={top}
        />
        <Link to="/dashboard/budget" className="card lift block p-5">
          {budget.monthly ? (
            <>
              <p className="mb-2 flex justify-between gap-2 text-sm font-semibold">
                <span>{total > budget.monthly ? `Over by ${formatRs(total - budget.monthly)}` : `${formatRs(budget.monthly - total)} left`}</span>
                <span className="text-(--color-text-secondary)">of {formatRs(budget.monthly)}</span>
              </p>
              <Bar value={total} max={budget.monthly} color={LEVEL_COLOR[state]} label="Monthly budget used" />
            </>
          ) : (
            <p className="text-sm font-semibold text-(--color-primary)">Set a monthly budget →</p>
          )}
        </Link>
      </div>

      <div className="space-y-3">
        {repeats.length > 0 && (
          <div>
            <p className="mb-2 text-xs text-(--color-text-secondary)">Buy it again</p>
            <div className="flex flex-wrap gap-2">
              {repeats.map((e) => (
                <button key={e.id} type="button" className="chip inline-flex! cursor-pointer items-center gap-1"
                  onClick={() => setTemplate((t) => ({ id: t.id + 1, amount: e.amount, description: e.description, category: e.category }))}>
                  <RotateCw size={12} /> {e.description} · {formatRs(e.amount)}
                </button>
              ))}
            </div>
          </div>
        )}
        {/* a new key refills the form with the picked item */}
        <ExpenseForm key={template.id} initial={template} categories={categories} onAdd={onAdd} />
      </div>
    </div>
  );
}
