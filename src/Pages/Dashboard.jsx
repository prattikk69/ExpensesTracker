import { useEffect, useState } from "react";
import { useAuth } from "../auth/useAuth";
import Footer from "../components/Footer";
import Nav from "../components/Nav";
import SummaryCard from "../components/SummaryCard";
import ExpenseForm from "../components/ExpenseForm";
import EntryList from "../components/EntryList";
import { createExpense, deleteExpense, getExpenses } from "../api/expenses";

const startOfMonth = (date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1);

export default function Dashboard() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const { setUser } = useAuth();
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState({ key: null, entries: [], error: false });

  const key = month.getTime();
  const isLoading = result.key !== key;
  const entries = isLoading ? [] : result.entries;
  const isCurrentMonth = key === startOfMonth(new Date()).getTime();
  const reload = () => setReloadCount((n) => n + 1);

  useEffect(() => {
    document.title = "Dashboard";
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const from = new Date(key);

    getExpenses({ from, to: startOfMonth(from, 1), signal: controller.signal })
      .then((data) => setResult({ key, entries: data, error: false }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        if (error.status === 401) return setUser(null);
        console.error(error);
        setResult({ key, entries: [], error: true });
      });

    return () => controller.abort();
  }, [key, reloadCount, setUser]);

  async function handleAdd(expense) {
    await createExpense(expense);
    setMonth(startOfMonth(new Date())); // new entries belong to the current month
    reload();
  }

  async function handleDelete(id) {
    await deleteExpense(id);
    reload();
  }

  // summary numbers are derived from the entries, never stored separately
  const total = entries.reduce((sum, e) => sum + e.amount, 0);
  const todayTotal = entries
    .filter((e) => new Date(e.createdAt).toDateString() === new Date().toDateString())
    .reduce((sum, e) => sum + e.amount, 0);
  const byCategory = entries.reduce(
    (totals, e) => ({ ...totals, [e.category]: (totals[e.category] ?? 0) + e.amount }),
    {},
  );
  const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]?.[0];

  return (
    <>
      <Nav
        month={month}
        isCurrentMonth={isCurrentMonth}
        onPrevious={() => setMonth((m) => startOfMonth(m, -1))}
        onNext={() => setMonth((m) => startOfMonth(m, 1))}
      />
      <main className="mx-auto grid max-w-4xl grid-cols-1 items-start gap-6 px-3 py-5 sm:px-4 sm:py-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-7 xl:max-w-5xl">
        <div className="space-y-5">
          <SummaryCard
            label={
              isCurrentMonth
                ? "Total spent this month"
                : `Total spent in ${month.toLocaleDateString("en-US", { month: "long" })}`
            }
            total={total}
            count={entries.length}
            today={isCurrentMonth ? todayTotal : null}
            topCategory={topCategory}
          />
          <ExpenseForm onAdd={handleAdd} />
        </div>
        <EntryList
          entries={entries}
          isLoading={isLoading}
          error={!isLoading && result.error}
          onRetry={() => {
            setResult({ key: null, entries: [], error: false });
            reload();
          }}
          onDelete={handleDelete}
        />
      </main>
      <Footer />
    </>
  );
}
