import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (items) => items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add("shown");
          observer.unobserve(item.target);
        }
      }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
