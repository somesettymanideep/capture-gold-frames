import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import bannerPalace from "@/assets/banner-palace-couple.jpg.asset.json";
import { brandButton } from "@/components/BrandButton";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/site";
import { cn, hostedAssetUrl } from "@/lib/utils";

const TITLE = "Photography Services | UB Capture Photography";
const DESCRIPTION =
  "Wedding, pre-wedding, event, portrait, candid and cinematic photography services crafted around your story by UB Capture Photography.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        crumb="Services"
        subtitle="Photography crafted around your story."
        image={hostedAssetUrl(bannerPalace.url)}
        imageAlt="Couple in wedding finery before an illuminated palace at night"
      />

      <div className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
        <div className="space-y-24 lg:space-y-32">
          {services.map((service, i) => {
            const imageRight = i % 2 === 1;
            return (
              <section key={service.key} className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                <Reveal
                  kind={imageRight ? "right" : "left"}
                  className={cn(imageRight && "lg:order-2")}
                >
                  <div className="relative">
                    <div className="absolute -inset-3 border border-gold/30 sm:-inset-4" />
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={1280}
                      height={960}
                      loading="lazy"
                      decoding="async"
                       className="relative block h-auto w-full"
                    />
                  </div>
                </Reveal>

                <Reveal
                  kind={imageRight ? "left" : "right"}
                  className={cn(imageRight && "lg:order-1")}
                >
                  <div>
                    <p className="label-eyebrow">{String(i + 1).padStart(2, "0")} — Service</p>
                    <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-4xl">
                      {service.title}
                    </h2>
                    <div className="gold-hairline mt-6 max-w-[140px]" />
                    <p className="mt-7 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.long}
                    </p>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-foreground/85">
                          <Check className="mt-0.5 size-4 shrink-0 text-gold" strokeWidth={1.6} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/services/$serviceId"
                      params={{ serviceId: service.key }}
                      className={cn(brandButton(), "mt-10")}
                    >
                      Explore This Service
                    </Link>
                  </div>
                </Reveal>
              </section>
            );
          })}
        </div>
      </div>

      <CTASection />
    </>
  );
}
