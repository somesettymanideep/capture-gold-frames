import { Link, createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { useEffect, useState } from "react";
import { ArrowRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import formBg from "@/assets/form-bg.png.asset.json";
import galTwo from "@/assets/gal-2.jpg";
import bannerWeddingRitual from "@/assets/banner-wedding-ritual.jpg.asset.json";
import logo from "@/assets/ub-capture-logo.png.asset.json";
import { BrandAnchor } from "@/components/BrandButton";
import { ConsultationForm } from "@/components/ConsultationForm";
import { Reveal } from "@/components/Reveal";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { gallery, site, whatsappLink } from "@/lib/site";
import { hostedAssetUrl } from "@/lib/utils";

const TITLE = "Contact UB Capture Photography | Book a Consultation";
const DESCRIPTION =
  "Call, WhatsApp or email UB Capture Photography to plan your wedding, event or portrait photography and book a consultation.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const cards: Array<{
  Icon: ComponentType<{ className?: string; strokeWidth?: number | string }>;
  label: string;
  value: string;
  href?: string;
  note: string;
  iconClass?: string;
  wide?: boolean;
  watermark?: boolean;
  medallion?: boolean;
}> = [
  {
    Icon: Phone,
    label: "Call Us",
    value: site.phone,
    href: site.phoneHref,
    note: "Mon – Sat, 9:00 AM – 7:00 PM",
    watermark: true,
  },
  {
    Icon: WhatsAppIcon,
    iconClass: "text-[#25D366]",
    label: "WhatsApp",
    value: site.phone,
    href: whatsappLink("Hello UB Capture Photography, I would like to enquire about a shoot."),
    note: "Quick replies, faster coordination",
    watermark: true,
  },
  {
    Icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "We'll get back to you soon",
    watermark: true,
  },
  {
    Icon: MapPin,
    label: "Studio Location",
    value: site.location,
    note: "Visit us for a quick meet",
    watermark: true,
  },
];

function EnquirySlider() {
  const slides = gallery.slice(0, 6);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-full min-h-[420px] overflow-hidden rounded-[5px] border border-gold/20 shadow-2xl lg:min-h-[560px]">
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[2000ms] ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="image-overlay-light pointer-events-none absolute inset-0" />
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photo ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === index ? "w-6 bg-gold" : "w-1.5 bg-foreground/40 hover:bg-gold/70"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div className="overflow-x-clip">
      <section className="cinematic-theme relative flex min-h-[350px] items-center overflow-hidden pt-24">
        <img
          src={hostedAssetUrl(bannerWeddingRitual.url)}
          alt="Groom applying sindoor to the bride during a traditional wedding ceremony"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-center"
        />
        <div className="cinematic-overlay absolute inset-0" />
        <div className="service-grain pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:pl-16 lg:px-8 lg:pl-20">
          <Reveal kind="up">
            <div className="max-w-2xl">
              <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-3 text-[0.62rem] tracking-[0.28em] uppercase">
                <Link to="/" className="text-muted-foreground transition-colors hover:text-gold-contrast">
                  Home
                </Link>
                <span className="h-px w-7 bg-gold" />
                <span className="text-gold-contrast">Contact Us</span>
              </nav>
              <h1 className="hero-heading mb-2 text-3xl text-foreground sm:text-4xl">Contact Us</h1>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dark-surface border-y border-gold/20 bg-ink">
        <div className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-14 lg:px-8 lg:py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ Icon, label, value, href, note, iconClass, wide, watermark, medallion }, i) => {
              const cardClass =
                "group relative h-full overflow-hidden rounded-[25px] border border-gold/20 bg-card-ink shadow-2xl transition-all duration-500 hover:border-gold/50 hover:shadow-gold/20";
              const content = (
                <>
                  {watermark && (
                    <Icon
                      className={`absolute right-2 top-2 size-14 ${iconClass ?? "text-gold"} opacity-10`}
                      strokeWidth={1}
                      aria-hidden
                    />
                  )}
                  {wide && !medallion ? (
                    <div className="flex items-start gap-5 p-6 sm:p-7">
                      <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/5">
                        <Icon className={`size-5 text-gold-contrast ${iconClass ?? ""}`} strokeWidth={1.5} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.6rem] font-medium uppercase tracking-[0.2em] text-gold-contrast">
                          {label}
                        </span>
                        <span className="mt-2 block font-[family-name:var(--font-display)] text-lg leading-snug text-foreground">
                          {value}
                        </span>
                        <span className="mt-1.5 block text-xs text-muted-foreground">{note}</span>
                      </span>
                    </div>
                  ) : wide && medallion ? (
                    <div className="flex items-start justify-between gap-6 p-6 sm:p-7">
                      <span className="min-w-0">
                        <span className="block text-[0.6rem] font-medium uppercase tracking-[0.2em] text-gold-contrast">
                          {label}
                        </span>
                        <span className="mt-2 block font-[family-name:var(--font-display)] text-lg leading-tight text-foreground">
                          {value}
                        </span>
                        <span className="mt-1.5 block text-xs text-muted-foreground">{note}</span>
                      </span>
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gold/10">
                        <Icon className={`size-5 text-gold-contrast ${iconClass ?? ""}`} strokeWidth={1.5} />
                      </span>
                    </div>
                  ) : (
                    <div className="relative p-6">
                      <span className="block text-[0.6rem] font-medium uppercase tracking-[0.2em] text-gold-contrast">
                        {label}
                      </span>
                      <span className="mt-2 block font-[family-name:var(--font-display)] text-lg leading-tight text-foreground">
                        {value}
                      </span>
                      <span className="mt-1.5 block text-xs text-muted-foreground">{note}</span>
                    </div>
                  )}
                </>
              );
              return (
                <Reveal
                  key={label}
                  kind="up"
                  delay={i * 80}
                >
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className={`block h-full ${cardClass}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={`h-full ${cardClass}`}>{content}</div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dark-surface relative overflow-hidden bg-ink">
        <img
          src={hostedAssetUrl(formBg.url)}
          alt="UB Capture photographer shooting a mountain sunset scene"
          width={1536}
          height={1024}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="image-overlay-light absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 py-20 max-[1360px]:!pl-16 lg:px-8 lg:py-24">
          <Reveal kind="up">
            <div className="max-w-2xl">
              <p className="label-eyebrow">Get In Touch</p>
              <h2 className="mt-5 text-4xl leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                Tell Us About Your <span className="text-gold-gradient italic">Moment</span>
              </h2>
              <div className="mt-7 h-px w-24 bg-gold" />
              <p className="mt-7 text-sm leading-7 text-muted-foreground sm:text-base">
                Share a few details and we'll get back to you with availability, packages and a
                plan tailored to your day. Prefer to talk? Call us or continue the conversation on
                WhatsApp.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid items-stretch gap-12 lg:grid-cols-2">
            <Reveal kind="left" className="h-full">
              <EnquirySlider />
            </Reveal>
            <Reveal kind="right">
              <div className="bg-card p-6 text-card-foreground shadow-2xl sm:p-10 lg:p-12">
                <ConsultationForm
                  submitLabel="Send Enquiry"
                  serviceLabel="Service"
                  showPrivacyNote
                />
              </div>
              <div className="mt-8 hidden items-center gap-5 lg:flex">
                <img src={hostedAssetUrl(logo.url)} alt="UB Capture Photography" className="h-16 w-16 object-contain" />
                <p className="font-[family-name:var(--font-display)] text-xl italic leading-snug text-gold-light">
                  Your Story.<br />Our Passion.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="dark-surface grid min-h-[500px] border-t border-border bg-ink lg:grid-cols-2">
        <div className="relative flex min-h-[430px] items-center overflow-hidden px-5 py-20 max-[1360px]:!pl-16 lg:px-[max(2rem,calc((100vw-80rem)/2))]">
          <img
            src={galTwo}
            alt="Cinematic portrait details photographed by UB Capture"
            width={900}
            height={1200}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
          />
          <div className="image-overlay-strong absolute inset-0" />
          <Reveal kind="left">
            <div className="relative z-10 max-w-md">
              <p className="label-eyebrow">Visit Our Studio</p>
              <h2 className="mt-5 text-5xl leading-none text-foreground">Find Us<br />Here</h2>
              <p className="mt-7 flex gap-3 text-sm leading-6 text-muted-foreground">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.5} />
                {site.location}
              </p>
              <p className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <Clock3 className="size-5 shrink-0 text-gold" strokeWidth={1.5} />
                Monday – Saturday, 9:00 AM – 7:00 PM
              </p>
              <BrandAnchor
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
                variant="outline"
                className="mt-8"
              >
                Get Directions <ArrowRight className="size-4" />
              </BrandAnchor>
            </div>
          </Reveal>
        </div>
        <div className="min-h-[430px] border-t border-border lg:border-t-0 lg:border-l">
          <iframe
            title="UB Capture Photography studio location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[430px] w-full"
          />
        </div>
      </section>
    </div>
  );
}
