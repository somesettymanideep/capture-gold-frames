import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/site";

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1800;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return value;
}

function StatItem({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const count = useCountUp(value, active);
  return (
    <div className="border-l border-border pl-6 text-left">
      <p className="text-gold-gradient font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl">
        {count}
        {suffix}
      </p>
      <p className="mt-3 text-[0.68rem] tracking-[0.24em] text-foreground/85 uppercase">{label}</p>
    </div>
  );
}

export function StatsSection() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="dark-surface border-y border-border bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 max-[1360px]:!pl-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-20">
        {stats.map((stat) => (
          <StatItem key={stat.label} {...stat} active={active} />
        ))}
      </div>
    </section>
  );
}
