import { useState } from "react";
import { ReceiptText, Trash2 } from "lucide-react";
import { CATEGORIES } from "../utils/categories";
import FormattedAmount from "./NumberFormatter";
import EmptyExpenses from "./EmptyExpenses";

function dayLabel(date) {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const short = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  if (date.toDateString() === new Date().toDateString()) return `Today, ${short}`;
  if (date.toDateString() === yesterday.toDateString()) return `Yesterday, ${short}`;
  return `${date.toLocaleDateString("en-US", { weekday: "short" })}, ${short}`;
}

// newest first, one group per local calendar day
function groupByDay(entries) {
  const groups = new Map();
  [...entries]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((entry) => {
      const key = new Date(entry.createdAt).toDateString();
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(entry);
    });
  return [...groups];
}

function EntryRow({ entry, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const Icon = CATEGORIES.find((c) => c.name === entry.category)?.icon ?? ReceiptText;
  const time = new Date(entry.createdAt).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  async function handleDelete() {
    if (!window.confirm(`Delete "${entry.description}"?`)) return;
    setIsDeleting(true);
    try {
      await onDelete(entry.id);
    } catch {
      window.alert("Couldn't delete the expense. Please try again.");
      setIsDeleting(false);
    }
  }

  return (
    <li className={`flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 ${isDeleting ? "opacity-40" : ""}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-(--color-chip) text-(--color-primary) max-[359px]:hidden">
        <Icon size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="wrap-break-word text-sm font-semibold">{entry.description}</p>
        <p className="text-xs text-(--color-text-secondary)">
          {entry.category} · {time}
        </p>
      </div>
      <p className="text-sm font-bold">
        <FormattedAmount amount={entry.amount} />
      </p>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isDeleting}
        aria-label={`Delete ${entry.description}`}
        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-(--color-text-secondary) hover:bg-(--color-expense-bg) hover:text-(--color-expense)"
      >
        <Trash2 size={14} />
      </button>
    </li>
  );
}

export default function EntryList({ entries, isLoading, error, onRetry, onDelete }) {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? entries : entries.filter((e) => e.category === filter);

  return (
    <section className="min-w-0">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="heading text-xl font-bold">Recent entries</h2>
        {!isLoading && !error && (
          <p className="text-xs text-(--color-text-secondary)">
            Showing {visible.length} {visible.length === 1 ? "entry" : "entries"}
          </p>
        )}
      </div>

      {/* one swipeable row on phones, wraps on larger screens */}
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-0.5 sm:flex-wrap sm:overflow-visible">
        {["All", ...CATEGORIES.map((c) => c.name)].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`chip shrink-0 cursor-pointer ${filter === name ? "chip-active" : ""}`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-4">
        {isLoading ? (
          <p role="status" className="card p-8 text-center text-sm text-(--color-text-secondary)">
            Loading entries...
          </p>
        ) : error ? (
          <div role="alert" className="card p-8 text-center text-sm">
            <p>Couldn't load your entries.</p>
            <button type="button" onClick={onRetry} className="chip chip-active mt-3 cursor-pointer">
              Try again
            </button>
          </div>
        ) : visible.length === 0 ? (
          <EmptyExpenses message={filter === "All" ? undefined : `Nothing under ${filter} this month.`} />
        ) : (
          groupByDay(visible).map(([day, items]) => (
            <div key={day}>
              <div className="mb-2 flex justify-between px-1 text-xs font-semibold text-(--color-text-secondary)">
                <h3>{dayLabel(new Date(day))}</h3>
                <FormattedAmount amount={items.reduce((sum, e) => sum + e.amount, 0)} />
              </div>
              <ul className="card divide-y divide-(--color-border)">
                {items.map((entry) => (
                  <EntryRow key={entry.id} entry={entry} onDelete={onDelete} />
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
