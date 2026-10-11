import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "fixed right-5 bottom-[88px] z-40 grid size-11 place-items-center rounded-[25px] border border-gold/40 bg-black text-gold backdrop-blur transition-all duration-500 hover:bg-gold hover:text-black focus-visible:bg-gold focus-visible:text-black dark:border-gold/40 dark:bg-white dark:text-gold dark:hover:bg-gold dark:hover:text-black dark:focus-visible:bg-gold dark:focus-visible:text-black sm:right-7 sm:bottom-[96px]",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-4" />
    </button>
  );
}
