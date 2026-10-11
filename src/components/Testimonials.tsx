import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [index]);

  const go = (next: number) =>
    setIndex(((next % testimonials.length) + testimonials.length) % testimonials.length);

  return (
    <section className="dark-surface border-y border-border bg-ink">
      <div className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
        <SectionHeading eyebrow="Testimonials" title="Stories From Our Clients" />

        <div className="relative mt-16 overflow-hidden">
          <div
            className="flex transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {testimonials.map((t) => (
              <figure key={t.name} className="w-full shrink-0 px-1">
                <div className="glass-panel mx-auto max-w-3xl px-7 py-12 text-center sm:px-14">
                  <div className="flex justify-center gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-8 font-[family-name:var(--font-display)] text-lg leading-relaxed text-foreground/95 italic sm:text-2xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-9 flex flex-col items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-full border border-gold/45 text-xs tracking-[0.14em] text-gold">
                      {t.initials}
                    </span>
                    <span className="text-[0.68rem] tracking-[0.26em] text-muted-foreground uppercase">
                      — {t.name}
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
               className="grid size-10 place-items-center rounded-[25px] border border-border text-foreground/80 transition-colors hover:border-gold hover:bg-foreground/10 hover:text-gold focus-visible:text-gold"
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={cn(
                    "h-px w-8 transition-colors duration-500",
                    i === index ? "bg-gold" : "bg-foreground/25",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
               className="grid size-10 place-items-center rounded-[25px] border border-border text-foreground/80 transition-colors hover:border-gold hover:bg-foreground/10 hover:text-gold focus-visible:text-gold"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
