import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Aperture,
  Camera,
  Film,
  Heart,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { services, type ServiceKey } from "@/lib/site";

const icons: Record<ServiceKey, typeof Camera> = {
  wedding: Heart,
  "pre-wedding": Sparkles,
  event: Aperture,
  portrait: UserRound,
  candid: Camera,
  cinematic: Film,
};

export function ServicesGrid() {
  return (
    <section className="bg-ink/40">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          eyebrow="What We Offer"
          title="Our Photography Services"
          subtitle="Professional photography designed to capture your most important moments."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.key];
            return (
              <Reveal key={service.key} kind="up" delay={i * 80}>
                <article className="hover-lift group h-full border border-border bg-card">
                  <div className="relative overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={1280}
                      height={960}
                      loading="lazy"
                      decoding="async"
                      className="h-56 w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    />
                    <div className="image-overlay-gradient absolute inset-0 opacity-70" />
                    <span className="dark-surface absolute bottom-4 left-4 grid size-10 place-items-center border border-gold/50 bg-ink/60 text-gold">
                      <Icon className="size-4" strokeWidth={1.4} />
                    </span>
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl tracking-tight">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {service.short}
                    </p>
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.key }}
                      className="mt-6 inline-flex items-center gap-2 text-[0.68rem] tracking-[0.24em] text-gold-contrast uppercase transition-colors hover:text-foreground focus-visible:text-foreground"
                    >
                      Explore Service
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
