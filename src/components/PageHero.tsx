import { Link } from "@tanstack/react-router";

export function PageHero({
  title,
  subtitle,
  image,
  imageAlt,
  crumb,
  serviceDetail = false,
}: {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  crumb: string;
  serviceDetail?: boolean;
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
      <div className="image-overlay-gradient absolute inset-0" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 md:pl-16 lg:px-8 lg:pl-20 lg:pb-20">
        <nav aria-label="Breadcrumb" className="text-[0.65rem] tracking-[0.28em] uppercase">
          <Link to="/" className="text-muted-foreground transition-colors hover:text-gold">
            Home
          </Link>
          <span className="mx-2 text-gold">/</span>
          {serviceDetail ? (
            <>
              <Link to="/services" className="text-muted-foreground transition-colors hover:text-gold">Services</Link>
              <span className="mx-2 text-gold">/</span>
            </>
          ) : null}
          <span aria-current="page" className="text-gold">{crumb}</span>
        </nav>
        <h1 className="hero-heading animate-fade-up mt-6 text-4xl text-foreground sm:text-5xl md:text-6xl">
          {title}
        </h1>
        <div className="animate-gold-sweep mt-6 h-px w-24 bg-gold" />
        {subtitle ? (
          <p className="hero-subheading mt-5 max-w-2xl text-sm text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        ) : null}
        {serviceDetail ? (
          <Link to="/portfolio" className="mt-5 inline-flex items-center gap-2 text-xs text-gold transition-colors hover:text-foreground">
            View Portfolio <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </div>
    </section>
  );
}
