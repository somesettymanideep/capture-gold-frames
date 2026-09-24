import { Link } from "@tanstack/react-router";

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  crumb,
}: {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  crumb: string;
}) {
  return (
    <section className="cinematic-theme relative flex h-[62vh] min-h-[420px] items-end overflow-hidden">
      <img
        src={image}
        alt={imageAlt}
        width={1920}
        height={1088}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/50" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 lg:px-8 lg:pb-20">
        <nav aria-label="Breadcrumb" className="text-[0.65rem] tracking-[0.28em] uppercase">
          <Link to="/" className="text-muted-foreground transition-colors hover:text-gold">
            Home
          </Link>
          <span className="mx-2 text-gold">/</span>
          <span className="text-gold">{crumb}</span>
        </nav>
        <h1 className="animate-fade-up mt-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <div className="animate-gold-sweep mt-6 h-px w-24 bg-gold" />
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
