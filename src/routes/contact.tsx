import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import heroTwo from "@/assets/hero-2.jpg";
import { ConsultationForm } from "@/components/ConsultationForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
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
  },
  {
    Icon: MessageCircle,
    label: "WhatsApp",
    value: site.phone,
    href: whatsappLink("Hello UB Capture Photography, I would like to enquire about a shoot."),
  },
  {
    Icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    Icon: MapPin,
    label: "Location",
    value: site.location,
  },
];

function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's Create Something Beautiful"
        crumb="Contact"
        subtitle="Have an event or photography project in mind? We'd love to hear from you."
        image={heroTwo}
        imageAlt="Elegant couple photographed at dusk with a city skyline"
      />

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, label, value, href }, i) => {
            const body = (
              <>
                 <span className="grid size-11 place-items-center border border-gold/45 text-gold-contrast">
                  <Icon className="size-4" strokeWidth={1.5} />
                </span>
                <span className="mt-6 block text-[0.62rem] tracking-[0.26em] text-muted-foreground uppercase">
                  {label}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-foreground/90">{value}</span>
              </>
            );
            return (
              <Reveal key={label} kind="up" delay={i * 80}>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="hover-lift block h-full border border-border bg-card p-7"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="hover-lift h-full border border-border bg-card p-7">{body}</div>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal kind="left">
            <div>
              <p className="label-eyebrow">Enquiry</p>
              <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-4xl">
                Tell Us About Your Moment
              </h2>
              <div className="gold-hairline mt-6 max-w-[140px]" />
              <p className="mt-7 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Share a few details and we'll get back to you with availability, packages and a
                plan tailored to your day. Prefer to talk? Call us or continue the conversation on
                WhatsApp.
              </p>
            </div>
          </Reveal>
          <Reveal kind="right">
            <div className="border border-border bg-card p-7 sm:p-10">
              <ConsultationForm submitLabel="Send Enquiry" serviceLabel="Service" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dark-surface border-t border-border bg-ink">
        <div className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
          <SectionHeading eyebrow="Studio" title="Find Us" />
        </div>
        <div className="mt-14 h-[420px] w-full border-t border-border">
          <iframe
            title="UB Capture Photography studio location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full grayscale-[35%]"
          />
        </div>
      </section>
    </>
  );
}
