import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { GalleryItem } from "@/lib/site";

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate(index + 1);
      if (e.key === "ArrowLeft") onNavigate(index - 1);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, onClose, onNavigate]);

  const item = items[index];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photograph viewer"
      className="dark-surface fixed inset-0 z-[60] flex flex-col bg-ink/97 backdrop-blur-sm"
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]!.clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const delta = e.changedTouches[0]!.clientX - touchStart.current;
        if (Math.abs(delta) > 50) onNavigate(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-5 lg:px-8">
        <span className="text-[0.68rem] tracking-[0.3em] text-gold uppercase">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="grid size-10 place-items-center rounded-[25px] border border-border text-foreground transition-colors hover:border-gold hover:bg-foreground/10 hover:text-gold"
        >
          <X className="size-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
        <button
          type="button"
          onClick={() => onNavigate(index - 1)}
          aria-label="Previous photograph"
          className="absolute left-2 z-10 grid size-11 place-items-center rounded-[25px] border border-border bg-ink/60 text-foreground transition-colors hover:border-gold hover:bg-foreground/10 hover:text-gold lg:left-8"
        >
          <ChevronLeft className="size-5" />
        </button>

        <figure className="flex max-h-full flex-col items-center">
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            decoding="async"
            className="animate-fade-up max-h-[74vh] w-auto max-w-full object-contain"
          />
          <figcaption className="mt-5 text-center text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {item.category}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => onNavigate(index + 1)}
          aria-label="Next photograph"
          className="absolute right-2 z-10 grid size-11 place-items-center rounded-[25px] border border-border bg-ink/60 text-foreground transition-colors hover:border-gold hover:bg-foreground/10 hover:text-gold lg:right-8"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
