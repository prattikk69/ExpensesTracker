import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, CalendarDays, ChartPie, PencilLine } from "lucide-react";
import Footer from "../components/Footer";

const features = [
  { icon: PencilLine, title: "Write it down", text: "Note the amount, what you bought and a category in a few seconds." },
  { icon: ChartPie, title: "See where it goes", text: "Your monthly total, today's spending and top category, at a glance." },
  { icon: CalendarDays, title: "Look back", text: "Entries are grouped by day. Filter by category or browse earlier months." },
];

export default function Index() {
  useEffect(() => {
    document.title = "Khata - Daily Expense Diary";
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-(--color-border) bg-(--color-surface-card)">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between px-4">
          <span className="flex items-center gap-2">
            <span className="grid size-8 place-items-center rounded-lg bg-(--color-primary) text-(--color-text-on-primary)">
              <BookOpen size={18} />
            </span>
            <span className="heading text-lg font-bold">Khata</span>
          </span>
          <Link to="/login" className="chip">Log in</Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:py-20">
        <section className="text-center">
          <h1 className="heading text-4xl font-bold sm:text-5xl">Your daily expense diary</h1>
          <p className="mx-auto mt-4 max-w-xl text-(--color-text-secondary)">
            Khata helps you keep track of everyday spending in rupees, from vegetables and milk
            to bus fare and bills. Write down what you bought, just like a diary.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/signup" className="rounded-xl bg-(--color-primary) px-6 py-3 font-semibold text-(--color-text-on-primary) hover:bg-(--color-primary-hover)">
              Create a free account
            </Link>
            <Link to="/login" className="rounded-xl border border-(--color-border) bg-(--color-surface-card) px-6 py-3 font-semibold text-(--color-primary) hover:border-(--color-primary)">
              I already have one
            </Link>
          </div>
        </section>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card p-5">
              <Icon className="text-(--color-primary)" />
              <h2 className="heading mt-3 text-lg font-bold">{title}</h2>
              <p className="mt-1 text-sm text-(--color-text-secondary)">{text}</p>
            </li>
          ))}
        </ul>
      </main>

      <Footer />
    </div>
  );
}
