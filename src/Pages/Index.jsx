import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BellRing, BookOpen, Bus, CalendarDays, ChartPie, Download, Droplet, Gauge, Leaf, PencilLine, ShieldCheck, Smartphone } from "lucide-react";
import Footer from "../components/Footer";
import { Bar } from "../components/Meter";
import { useReveal } from "../hooks/useReveal";

const features = [
  { icon: PencilLine, title: "Write it in seconds", text: "Amount, what you bought, a category. Repeat your usual purchases with one tap." },
  { icon: Gauge, title: "Set your limits", text: "A monthly budget, plus separate limits for any category you want to watch." },
  { icon: BellRing, title: "Get warned early", text: "Choose the point where Khata warns you, before the money is gone." },
  { icon: ChartPie, title: "See where it goes", text: "Totals, top category, category bars and a day-by-day chart." },
  { icon: CalendarDays, title: "Look back anytime", text: "Entries grouped by day, with search, filters and earlier months." },
  { icon: Download, title: "Take your data", text: "Export any month as a CSV file and open it in a spreadsheet." },
];
const steps = [
  ["Create an account", "A name, an email and a password. It's free."],
  ["Set a monthly budget", "Decide how much you want to spend, and when to be warned."],
  ["Write as you spend", "Add each purchase and watch your budget meter move."],
];
const faqs = [
  ["Is Khata free?", "Yes. Create an account and start writing."],
  ["Does it connect to my bank or wallet?", "No. You write each expense yourself, like in a paper diary."],
  ["Do I have to log in every time?", "No. You stay logged in on your device until you log out."],
  ["Who can see my expenses?", "They are tied to your account. The admin's screens show how many entries you have, not what you bought."],
  ["Does it work on my phone?", "Yes. It works in the browser on phones, tablets and computers."],
];
const sample = [
  { icon: Leaf, name: "Fresh vegetables", amount: "Rs. 320" },
  { icon: Droplet, name: "Morning milk (2L)", amount: "Rs. 220" },
  { icon: Bus, name: "Bus & tempo fare", amount: "Rs. 140" },
];

const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-(--color-primary) px-7 py-4 text-lg font-semibold text-(--color-text-on-primary) transition-transform hover:-translate-y-0.5 hover:bg-(--color-primary-hover)";
const title = "heading text-3xl font-bold sm:text-5xl";
const wrap = "mx-auto max-w-6xl px-5";

export default function Index() {
  useReveal();
  useEffect(() => {
    document.title = "Khata - Daily Expense Diary";
  }, []);

  return (
    <div className="overflow-x-clip">
      <header className="sticky top-0 z-40 border-b border-(--color-border) bg-(--color-surface-card)/90 backdrop-blur">
        <div className={`${wrap} flex h-20 items-center justify-between gap-3`}>
          <span className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-(--color-primary) text-(--color-text-on-primary)"><BookOpen /></span>
            <span className="heading text-2xl font-bold">Khata</span>
          </span>
          <nav className="flex items-center gap-5 font-semibold">
            <a href="#features" className="hidden hover:text-(--color-primary) md:inline">Features</a>
            <a href="#how" className="hidden hover:text-(--color-primary) md:inline">How it works</a>
            <a href="#faq" className="hidden hover:text-(--color-primary) md:inline">FAQ</a>
            <Link to="/login" className="rounded-xl border border-(--color-primary) px-5 py-2 text-(--color-primary)">Log in</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-linear-to-b from-(--color-accent-soft) to-(--color-bg-app)">
          <div className={`${wrap} grid min-h-[calc(100svh-5rem)] items-center gap-12 py-14 lg:grid-cols-2`}>
            <div className="fade-up text-center lg:text-left">
              <h1 className="heading text-5xl leading-[1.05] font-bold sm:text-7xl">Know where every rupee goes.</h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-(--color-text-secondary) sm:text-xl lg:mx-0">
                Khata is your daily expense diary. Write down what you buy, set a budget, and get a warning before you overspend.
              </p>
              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
                <Link to="/signup" className={primary}>Start your diary <ArrowRight /></Link>
                <a href="#features" className="rounded-xl border border-(--color-border) bg-(--color-surface-card) px-7 py-4 text-lg font-semibold">See what it does</a>
              </div>
            </div>

            <div className="float card mx-auto w-full max-w-md p-6 shadow-2xl" aria-label="Example of the Khata dashboard">
              <p className="text-sm text-(--color-text-secondary)">Example month</p>
              <p className="heading text-5xl font-bold">Rs. 14,850</p>
              <div className="mt-4"><Bar value={74} max={100} label="Example budget used" /></div>
              <p className="mt-2 text-sm text-(--color-text-secondary)">74% of a Rs. 20,000 budget</p>
              <ul className="mt-4 divide-y divide-(--color-border)">
                {sample.map(({ icon: Icon, name, amount }) => (
                  <li key={name} className="flex items-center gap-3 py-3">
                    <span className="grid size-10 place-items-center rounded-full bg-(--color-chip) text-(--color-primary)"><Icon size={18} /></span>
                    <span className="flex-1 font-semibold">{name}</span>
                    <span className="font-bold whitespace-nowrap">{amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="features" className={`${wrap} scroll-mt-20 py-24`}>
          <h2 className={`reveal ${title} text-center`}>Everything a paper khata can't do</h2>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title: name, text }) => (
              <li key={name} className="reveal">
                <div className="card lift h-full p-8">
                  <span className="grid size-14 place-items-center rounded-2xl bg-(--color-accent-soft) text-(--color-primary)"><Icon size={28} /></span>
                  <h3 className="heading mt-5 text-2xl font-bold">{name}</h3>
                  <p className="mt-2 text-(--color-text-secondary)">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-(--color-primary) py-24 text-(--color-text-on-primary)">
          <div className={`${wrap} reveal grid items-center gap-12 md:grid-cols-2`}>
            <div>
              <h2 className={title}>A budget meter that speaks up</h2>
              <p className="mt-5 text-lg opacity-90">The meter is green while you're on track, turns amber as you get close, and red when you pass your limit.</p>
            </div>
            <div className="card space-y-6 p-7 text-(--color-text-primary)">
              {[["On track", 45, "var(--color-primary)"], ["Getting close", 85, "var(--color-warning)"], ["Over the limit", 100, "var(--color-expense)"]].map(([name, value, color]) => (
                <div key={name}>
                  <p className="mb-2 font-semibold">{name}</p>
                  <Bar value={value} max={100} color={color} label={name} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className={`${wrap} scroll-mt-20 py-24`}>
          <h2 className={`reveal ${title} text-center`}>Start in three steps</h2>
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map(([name, text], i) => (
              <li key={name} className="reveal card p-8">
                <span className="heading text-6xl font-bold text-(--color-highlight)">{i + 1}</span>
                <h3 className="heading mt-4 text-2xl font-bold">{name}</h3>
                <p className="mt-2 text-(--color-text-secondary)">{text}</p>
              </li>
            ))}
          </ol>
          <div className="reveal mt-12 grid gap-6 md:grid-cols-2">
            {[[ShieldCheck, "Your own account", "Passwords are stored hashed, and your entries are tied to your login."], [Smartphone, "Made for the pocket", "Add an expense at the shop, then review it later on a bigger screen."]].map(([Icon, name, text]) => (
              <div key={name} className="flex gap-4">
                <Icon size={32} className="shrink-0 text-(--color-primary)" />
                <div><h3 className="heading text-xl font-bold">{name}</h3><p className="text-(--color-text-secondary)">{text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-24">
          <h2 className={`reveal ${title} text-center`}>Questions</h2>
          <div className="mt-10 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="reveal card p-5">
                <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
                <p className="mt-3 text-(--color-text-secondary)">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-(--color-accent-soft) py-24 text-center">
          <div className={`${wrap} reveal`}>
            <h2 className={title}>Start your diary today</h2>
            <p className="mt-4 mb-8 text-lg text-(--color-text-secondary)">The first entry takes less than a minute.</p>
            <Link to="/signup" className={primary}>Create a free account <ArrowRight /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
