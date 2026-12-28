import { Link } from "react-router-dom";
import { useEffect } from "react";

export default function Index() {
  
  useEffect(()=>{document.title = "Home"},[])
  return (
    <div
      className="mx-auto w-[calc(100%-2rem)] max-w-md border border-(--color-border) rounded-2xl mt-[25vh] flex-col sm:flex-row text-center bg-(--color-surface-card)
      shadow-2xl flex justify-center items-center p-5 gap-4"
    >
      <Link
        to="/signup"
        className="border border-(--color-primary) bg-(--color-primary) text-(--color-text-on-primary) hover:bg-(--color-primary-hover) rounded-xl p-2 px-4 font-medium transition-colors"
      >
        Go to Signup
      </Link>
      <Link
        to="/login"
        className="border border-(--color-border) bg-(--color-accent-soft) text-(--color-primary) hover:border-(--color-primary) rounded-xl p-2 px-4 font-medium transition-colors"
      >
        Go to Login
      </Link>
      <Link
        to="/dashboard"
        className="border border-(--color-border) bg-(--color-accent-soft) text-(--color-primary) hover:border-(--color-primary) rounded-xl p-2 px-4 font-medium transition-colors"
      >
        Go to Dashboard
      </Link>
    </div>
  );
}
