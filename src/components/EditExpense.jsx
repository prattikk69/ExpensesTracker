import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFeedback } from "../feedback/useFeedback";

const fieldClass = "mt-1 mb-3 h-11 w-full rounded-lg border border-(--color-border) bg-(--color-surface-card) px-3 text-base sm:text-sm";

// datetime-local inputs need local time without a time zone
const toInput = (value) => {
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function EditExpense({ entry, categories, onSave, onClose }) {
  const dialog = useRef(null);
  const { notify } = useFeedback();
  const [form, setForm] = useState({
    description: entry.description,
    amount: entry.amount,
    category: entry.category,
    createdAt: toInput(entry.createdAt),
  });
  const [isSaving, setIsSaving] = useState(false);
  const names = [...new Set([...categories.map((c) => c.name), entry.category])];
  const field = (name) => ({
    id: `edit-${name}`,
    required: true,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(entry.id, {
        ...form,
        description: form.description.trim(),
        amount: Number(form.amount),
        // keep the exact original time unless it was changed
        createdAt: form.createdAt === toInput(entry.createdAt) ? entry.createdAt : new Date(form.createdAt).toISOString(),
      });
      notify("Expense updated");
      onClose();
    } catch (error) {
      notify(error.status ? error.message : "Couldn't save your changes.", "error");
      setIsSaving(false);
    }
  }

  return createPortal(
    <dialog ref={dialog} onClose={onClose} aria-labelledby="edit-title" className="card pop-in m-auto w-[calc(100%-2rem)] max-w-sm p-5 text-(--color-text-primary) backdrop:bg-black/40">
      <form onSubmit={handleSubmit}>
        <h2 id="edit-title" className="heading mb-3 text-xl font-bold">Edit expense</h2>
        <label htmlFor="edit-description" className="text-xs">What did you spend on?</label>
        <input {...field("description")} maxLength={80} className={fieldClass} />
        <label htmlFor="edit-amount" className="text-xs">Amount (NPR)</label>
        <input {...field("amount")} type="number" min="0.01" step="0.01" inputMode="decimal" className={fieldClass} />
        <label htmlFor="edit-category" className="text-xs">Category</label>
        <select {...field("category")} className={fieldClass}>
          {names.map((name) => <option key={name}>{name}</option>)}
        </select>
        <label htmlFor="edit-createdAt" className="text-xs">Date and time</label>
        <input {...field("createdAt")} type="datetime-local" className={fieldClass} />
        <div className="flex justify-end gap-2">
          <button type="button" className="chip cursor-pointer" onClick={onClose}>Cancel</button>
          <button type="submit" disabled={isSaving} className="cursor-pointer rounded-full px-5 py-1.5 text-xs font-semibold disabled:opacity-60">
            {isSaving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </dialog>,
    document.body,
  );
}
