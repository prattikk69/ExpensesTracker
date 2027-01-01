import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AuthCard({ title, children }) {
  return (
    <main className="card fade-up mx-auto my-10 w-[calc(100%-2rem)] max-w-md p-6 sm:mt-[12vh] sm:p-8">
      <Link to="/login" className="inline-flex items-center gap-1 text-sm text-(--color-text-secondary) hover:text-(--color-primary)">
        <ArrowLeft size={16} /> Back to login
      </Link>
      <h1 className="heading my-4 text-2xl font-bold">{title}</h1>
      {children}
    </main>
  );
}
