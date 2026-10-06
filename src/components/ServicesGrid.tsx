import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";

export function ServicesGrid() {
  return (
    <section className="dark-surface bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="text-center">
          <Reveal kind="up">
            <p className="label-eyebrow">What We Offer</p>
          </Reveal>
          <Reveal kind="up" delay={80}>
            <h2 className="mt-5 text-4xl italic font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Our Photography Services
            </h2>
          </Reveal>
          <Reveal kind="up" delay={140}>
            <div className="mt-7 flex items-center justify-center gap-4 py-2">
              <div className="h-px w-12 bg-gold/30" />
              <div className="size-1.5 rotate-45 border border-gold" />
              <div className="h-px w-12 bg-gold/30" />
            </div>
          </Reveal>
          <Reveal kind="up" delay={200}>
            <p className="mx-auto mt-6 max-w-sm text-sm font-light leading-relaxed text-muted-foreground">
              Professional photography designed to capture your most important moments.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.key} kind="up" delay={i * 80}>
              <article className="group relative p-px bg-gradient-to-b from-gold/40 to-transparent">
                <div className="bg-card-ink relative flex h-full flex-col p-2">
                  <span className="absolute top-0 left-0 z-10 size-4 border-t border-l border-gold-light transition-all duration-500 group-hover:size-6" />
                  <span className="absolute bottom-0 right-0 z-10 size-4 border-b border-r border-gold-light transition-all duration-500 group-hover:size-6" />

                  <div className="relative aspect-[4/5] overflow-hidden grayscale transition-all duration-700 group-hover:grayscale-0">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={1280}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="bg-ink/20 absolute inset-0 transition-colors duration-500 group-hover:bg-transparent" />
                  </div>

                  <div className="flex flex-grow flex-col px-2 pt-6 pb-4">
                    <h3 className="text-xl tracking-tight text-foreground">{service.title}</h3>
                    <p className="mt-2 mb-6 text-xs leading-relaxed text-muted-foreground">
                      {service.short}
                    </p>
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.key }}
                      className="mt-auto rounded-[25px] border border-gold/30 py-2.5 text-center text-[0.68rem] font-bold tracking-[0.2em] text-gold-light uppercase transition-all duration-300 hover:bg-gold hover:text-ink focus-visible:bg-gold focus-visible:text-ink"
                    >
                      Explore Service
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
