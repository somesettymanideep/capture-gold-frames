import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import formBg from "@/assets/form-bg.png.asset.json";
import galTwo from "@/assets/gal-2.jpg";
import heroTwo from "@/assets/hero-2.jpg";
import logo from "@/assets/ub-capture-logo.png.asset.json";
import { BrandAnchor } from "@/components/BrandButton";
import { ConsultationForm } from "@/components/ConsultationForm";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";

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

const cards = [
  {
    Icon: Phone,
    label: "Call Us",
    value: site.phone,
    href: site.phoneHref,
    note: "Mon – Sat, 9:00 AM – 7:00 PM",
  },
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: site.phone,
    href: whatsappLink("Hello UB Capture Photography, I would like to enquire about a shoot."),
    note: "Quick replies, faster coordination",
  },
  {
    Icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "We'll get back to you soon",
  },
  {
    Icon: MapPin,
    label: "Location",
    value: site.location,
    note: "Visit us for a quick meet",
  },
];

function ContactPage() {
  return (
    <div className="overflow-x-clip">
      <section className="cinematic-theme relative min-h-[560px] overflow-hidden pt-28 sm:min-h-[620px] lg:min-h-[570px]">
        <img
          src={heroTwo}
          alt="Elegant couple photographed at dusk with a city skyline"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-center"
        />
        <div className="cinematic-overlay absolute inset-0" />
        <div className="service-grain pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto flex min-h-[440px] max-w-7xl items-end px-5 pb-16 lg:px-8 lg:pb-20">
          <Reveal kind="up">
            <div className="max-w-2xl">
              <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-3 text-[0.62rem] tracking-[0.28em] uppercase">
                <Link to="/" className="text-muted-foreground transition-colors hover:text-gold-contrast">
                  Home
                </Link>
                <span className="h-px w-7 bg-gold" />
                <span className="text-gold-contrast">Contact Us</span>
              </nav>
              <p className="label-eyebrow mb-4">Contact Us</p>
              <h1 className="max-w-xl text-5xl leading-[0.98] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Let&apos;s Create <span className="text-gold-gradient italic">Something Beautiful</span>
              </h1>
              <p className="mt-7 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                Have an event, a special moment or a creative project in mind? We&apos;d love to hear
                from you. Get in touch with us and let&apos;s turn your vision into timeless memories.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {cards.map(({ Icon, label, value, href, note }, i) => {
            const body = (
              <div className="flex h-full gap-4 p-6 lg:px-7 lg:py-9">
                <span className="grid size-10 shrink-0 place-items-center rounded-[25px] bg-gold/12 text-gold-contrast">
                  <Icon className="size-4" strokeWidth={1.5} />
                 </span>
                <span className="min-w-0">
                  <span className="block text-[0.58rem] tracking-[0.24em] text-muted-foreground uppercase">
                    {label}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-foreground/90">{value}</span>
                  <span className="mt-1.5 block text-[0.65rem] leading-relaxed text-muted-foreground">{note}</span>
                </span>
              </div>
            );
            return (
              <Reveal key={label} kind="up" delay={i * 80}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="block h-full border-b border-border transition-colors hover:bg-accent/45 sm:border-r lg:border-b-0"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="h-full border-b border-border sm:border-r lg:border-b-0">{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="dark-surface relative overflow-hidden bg-ink">
        <img
          src={formBg.url}
          alt="UB Capture photographer shooting a mountain sunset scene"
          width={1536}
          height={1024}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/25 via-ink/55 to-ink/90" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.22fr_0.78fr] lg:px-8 lg:py-24">
          <Reveal kind="left">
            <div className="bg-card p-6 text-card-foreground shadow-2xl sm:p-10 lg:p-12">
              <ConsultationForm
                submitLabel="Send Enquiry"
                serviceLabel="Service"
                showPrivacyNote
              />
            </div>
          </Reveal>
          <Reveal kind="right">
              <p className="label-eyebrow">Get In Touch</p>
              <h2 className="mt-5 text-4xl leading-[1.06] tracking-tight text-foreground sm:text-5xl">
                Tell Us About <br />Your <span className="text-gold-gradient italic">Moment</span>
              </h2>
              <div className="mt-7 h-px w-24 bg-gold" />
              <p className="mt-7 text-sm leading-7 text-muted-foreground sm:text-base">
                Share a few details and we&apos;ll get back to you with availability, packages and a
                plan tailored to your day. Prefer to talk? Call us or continue the conversation on
                WhatsApp.
              </p>
              <div className="mt-10 hidden items-center gap-5 lg:flex">
                <img src={logo.url} alt="UB Capture Photography" className="h-16 w-16 object-contain" />
                <p className="font-[family-name:var(--font-display)] text-xl italic leading-snug text-gold-light">
                  Your Story.<br />Our Passion.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal kind="right">
            <div className="bg-card p-6 text-card-foreground shadow-2xl sm:p-10 lg:p-12">
              <ConsultationForm
                submitLabel="Send Enquiry"
                serviceLabel="Service"
                showPrivacyNote
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dark-surface grid min-h-[500px] border-t border-border bg-ink lg:grid-cols-2">
        <div className="relative flex min-h-[430px] items-center overflow-hidden px-5 py-20 lg:px-[max(2rem,calc((100vw-80rem)/2))]">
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
            className="h-full min-h-[430px] w-full grayscale invert-[0.88] contrast-[0.85]"
          />
        </div>
      </section>
    </div>
  );
}
