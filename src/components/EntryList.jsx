import { useState } from "react";
import { Download, Pencil, Trash2 } from "lucide-react";
import CategoryIcon from "./CategoryIcon";
import { useFeedback } from "../feedback/useFeedback";
import FormattedAmount from "./NumberFormatter";
import EmptyExpenses from "./EmptyExpenses";
import EditExpense from "./EditExpense";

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

function EntryRow({ entry, categories, onDelete, onEdit }) {
  const { notify, confirm } = useFeedback();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const time = new Date(entry.createdAt).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  async function handleDelete() {
    if (!(await confirm(`Delete "${entry.description}"?`))) return;
    setIsDeleting(true);
    try {
      await onDelete(entry.id);
      notify("Expense deleted");
    } catch {
      notify("Couldn't delete the expense. Please try again.", "error");
      setIsDeleting(false);
    }
  }

  return (
    <li className={`flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 ${isDeleting ? "opacity-40" : ""}`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-(--color-chip) text-(--color-primary) max-[359px]:hidden">
        <CategoryIcon categories={categories} name={entry.category} size={16} />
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
        onClick={() => setIsEditing(true)}
        aria-label={`Edit ${entry.description}`}
        className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-(--color-text-secondary) hover:bg-(--color-accent-soft) hover:text-(--color-primary)"
      >
        <Pencil size={14} />
      </button>
      {isEditing && <EditExpense entry={entry} categories={categories} onSave={onEdit} onClose={() => setIsEditing(false)} />}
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

export default function EntryList({ entries, categories, onDelete, onEdit, onExport }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  // include names that only old entries still use
  const names = [...new Set([...categories.map((c) => c.name), ...entries.map((e) => e.category)])];
  const query = search.trim().toLowerCase();
  const visible = entries.filter(
    (e) => (filter === "All" || e.category === filter) && e.description.toLowerCase().includes(query),
  );

  return (
    <section className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="heading text-xl font-bold">Recent entries</h2>
        <button type="button" className="chip inline-flex! cursor-pointer items-center gap-1 disabled:opacity-40" disabled={!visible.length} onClick={() => onExport(visible)}>
          <Download size={14} /> Export CSV
        </button>
      </div>
      <input type="search" aria-label="Search entries" placeholder="Search what you bought" value={search} onChange={(e) => setSearch(e.target.value)} className="mt-3 h-11 w-full rounded-lg px-3 text-base sm:text-sm" />

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-0.5 sm:flex-wrap sm:overflow-visible">
        {["All", ...names].map((name) => (
          <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className={`chip shrink-0 cursor-pointer ${filter === name ? "chip-active" : ""}`}>
            {name}
          </button>
        ))}
      </div>

      <p className="mt-3 text-xs text-(--color-text-secondary)">
        Showing {visible.length} {visible.length === 1 ? "entry" : "entries"}
        {visible.length > 0 && <> · <FormattedAmount amount={visible.reduce((t, e) => t + e.amount, 0)} /></>}
      </p>

      <div className="mt-3 space-y-4">
        {visible.length === 0 ? (
          <EmptyExpenses message={entries.length ? "Nothing matches your filter." : undefined} />
        ) : (
          groupByDay(visible).map(([day, items]) => (
            <div key={day} className="fade-up">
              <div className="mb-2 flex justify-between px-1 text-xs font-semibold text-(--color-text-secondary)">
                <h3>{dayLabel(new Date(day))}</h3>
                <FormattedAmount amount={items.reduce((t, e) => t + e.amount, 0)} />
              </div>
              <ul className="card divide-y divide-(--color-border)">
                {items.map((entry) => (
                  <EntryRow key={entry.id} entry={entry} categories={categories} onDelete={onDelete} onEdit={onEdit} />
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
