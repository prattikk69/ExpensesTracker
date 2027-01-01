import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { addAnnouncement, addCategory, removeAnnouncement, removeCategory } from "../api/admin";
import { ICONS, iconFor } from "../utils/categories";
import { Bar } from "./Meter";

const addClass = "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold disabled:opacity-60";

export function Categories({ categories, usage, run, isBusy }) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("tag");
  const max = Math.max(...usage.map((u) => u.count), 1);

  async function handleSubmit(e) {
    e.preventDefault();
    if (await run(null, () => addCategory({ name, icon }))) setName("");
  }

  return (
    <div className="fade-up mt-4 space-y-4">
      <form onSubmit={handleSubmit} className="card p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <input aria-label="New category name" placeholder="New category name" required minLength={2} maxLength={24} value={name} onChange={(e) => setName(e.target.value)} className="h-11 flex-1 rounded-lg px-3 text-base sm:text-sm" />
          <button type="submit" disabled={isBusy} className={addClass}><Plus size={16} /> Add category</button>
        </div>
        <div role="radiogroup" aria-label="Icon" className="mt-3 flex flex-wrap gap-2">
          {Object.entries(ICONS).map(([key, Icon]) => (
            <button key={key} type="button" role="radio" aria-checked={icon === key} aria-label={key} onClick={() => setIcon(key)} className={`chip cursor-pointer p-2! ${icon === key ? "chip-active" : ""}`}>
              <Icon size={16} />
            </button>
          ))}
        </div>
      </form>

      <ul className="card divide-y divide-(--color-border)">
        {categories.map((c) => {
          const Icon = iconFor(categories, c.name);
          const count = usage.find((u) => u.category === c.name)?.count ?? 0;
          return (
            <li key={c._id} className="flex items-center gap-3 p-4">
              <Icon size={18} className="text-(--color-primary)" />
              <div className="min-w-0 flex-1">
                <p className="mb-1 flex justify-between text-sm font-semibold">
                  {c.name} <span className="text-xs font-normal text-(--color-text-secondary)">{count} entries</span>
                </p>
                <Bar value={count} max={max} label={`${c.name} usage`} />
              </div>
              <button type="button" disabled={isBusy} aria-label={`Remove ${c.name}`} className="chip cursor-pointer text-(--color-expense)"
                onClick={() => run(`Remove "${c.name}"? Old entries keep the name.`, () => removeCategory(c._id))}>
                <Trash2 size={14} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Announcements({ announcements, run, isBusy }) {
  const [text, setText] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (await run("Show this to every user?", () => addAnnouncement({ text }))) setText("");
  }

  return (
    <div className="fade-up mt-4 space-y-4">
      <form onSubmit={handleSubmit} className="card p-4">
        <textarea aria-label="Announcement" placeholder="Message for all users" required maxLength={280} rows={3} value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-lg border border-(--color-border) p-3 text-base sm:text-sm" />
        <button type="submit" disabled={isBusy} className={`${addClass} mt-2`}><Plus size={16} /> Publish</button>
      </form>
      <ul className="card divide-y divide-(--color-border)">
        {announcements.length === 0 && <li className="p-5 text-center text-sm">No announcements.</li>}
        {announcements.map((a) => (
          <li key={a._id} className="flex items-start gap-3 p-4 text-sm">
            <p className="flex-1 wrap-break-word">{a.text}</p>
            <button type="button" disabled={isBusy} aria-label="Delete announcement" className="chip cursor-pointer text-(--color-expense)"
              onClick={() => run("Delete this announcement?", () => removeAnnouncement(a._id))}>
              <Trash2 size={14} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
