import { useState } from "react";
import { Plus } from "lucide-react";
import { iconFor } from "../utils/categories";

const fieldClass =
  "rounded-lg border border-(--color-border) bg-(--color-surface-card) focus-within:border-(--color-primary)";

export default function ExpenseForm({ categories, initial, onAdd }) {
  const [amount, setAmount] = useState(initial?.amount ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [picked, setCategory] = useState(initial?.category);
  // fall back to the first one if nothing is picked or an admin removed it
  const category = categories.some((c) => c.name === picked) ? picked : categories[0]?.name;
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!description.trim()) return setError("Write what you spent on.");

    setIsSaving(true);
    setError("");
    try {
      await onAdd({
        amount: Number(amount),
        description: description.trim(),
        category,
        createdAt: new Date().toISOString(),
      });
      setAmount("");
      setDescription("");
    } catch (err) {
      setError(err.status ? err.message : "Couldn't save the expense. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5">
      <h2 className="heading text-xl font-bold">Add new expense</h2>
      <p className="text-sm text-(--color-text-secondary)">
        Write down what you bought, just like a diary.
      </p>

      <label htmlFor="amount" className="mt-4 mb-1 block text-xs text-(--color-text-secondary)">
        Amount (NPR)
      </label>
      <div className={`flex items-center gap-2 px-3 ${fieldClass}`}>
        <span className="text-sm font-semibold text-(--color-text-secondary)">Rs.</span>
        <input
          id="amount"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          required
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="h-11 w-full min-w-0 border-0! bg-transparent text-lg font-bold shadow-none!"
        />
      </div>

      <label htmlFor="description" className="mt-4 mb-1 block text-xs text-(--color-text-secondary)">
        What did you spend on?
      </label>
      <input
        id="description"
        type="text"
        required
        maxLength={80}
        placeholder="e.g. Fresh vegetables, Milk, Bus fare"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={`h-11 w-full px-3 text-base sm:text-sm ${fieldClass}`}
      />

      <fieldset className="mt-4">
        <legend className="mb-2 text-xs text-(--color-text-secondary)">Category</legend>
        <div className="flex flex-wrap gap-2">
          {categories.map(({ name }) => {
            const Icon = iconFor(categories, name);
            return (
            <label key={name} className="cursor-pointer">
              <input
                type="radio"
                name="category"
                value={name}
                checked={category === name}
                onChange={() => setCategory(name)}
                className="peer sr-only"
              />
              <span className="chip inline-flex! items-center gap-1.5 peer-checked:border-(--color-primary) peer-checked:bg-(--color-primary) peer-checked:text-(--color-text-on-primary) peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--color-primary)">
                <Icon size={13} /> {name}
              </span>
            </label>
            );
          })}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="mt-3 text-sm text-(--color-expense)">{error}</p>
      )}

      <button
        type="submit"
        disabled={isSaving}
        className="mt-5 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-semibold disabled:cursor-wait disabled:opacity-60"
      >
        <Plus size={16} /> {isSaving ? "Saving..." : "Add expense"}
      </button>
    </form>
  );
}
