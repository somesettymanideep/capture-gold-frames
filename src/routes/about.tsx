import { createFileRoute } from "@tanstack/react-router";
import aboutMain from "@/assets/about-main.jpg";
import founder from "@/assets/founder.jpg";
import bannerPalace from "@/assets/banner-palace-couple.jpg.asset.json";
import { BrandLink } from "@/components/BrandButton";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StatsSection } from "@/components/StatsSection";
import { timeline } from "@/lib/site";

const TITLE = "About UB Capture Photography | Our Story";
const DESCRIPTION =
  "The story, philosophy and founder behind UB Capture Photography — a studio built on emotion, authenticity and cinematic visual storytelling.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/about" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        crumb="About"
        subtitle="Photography built on emotion, patience and a deep respect for the moment."
        image={bannerPalace.url}
        imageAlt="Couple in wedding finery before an illuminated palace at night"
      />

      <section className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal kind="left">
            <div className="relative">
              <div className="absolute -inset-3 border border-gold/35 sm:-inset-5" />
              <img
                src={aboutMain}
                alt="Photographer in a dark studio holding a camera"
                width={1024}
                height={1280}
                loading="lazy"
                decoding="async"
                className="relative w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal kind="right">
            <div>
              <p className="label-eyebrow">Our Philosophy</p>
              <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-4xl md:text-[2.6rem]">
                Every Photograph Begins With a Story
              </h2>
              <div className="gold-hairline mt-7 max-w-[160px]" />
              <p className="mt-7 text-sm leading-relaxed text-muted-foreground sm:text-base">
                UB Capture Photography began with a simple conviction: a photograph is only
                valuable when it feels true. We work quietly, watching for the glance, the pause,
                the hand reaching for another — the details that carry a day's real emotion.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Creativity guides how we frame; authenticity decides what we keep. Every set is
                composed like a chapter — light shaped with intention, colour graded with restraint,
                sequencing built so your gallery reads as a story rather than a folder of files.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Professionalism holds it together: clear planning, punctual teams, backed-up
                deliveries and an obsessive eye on detail from the first frame to the final album.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {["Creativity", "Emotion", "Authenticity", "Storytelling", "Professionalism", "Detail"].map(
                  (pillar) => (
                    <span
                      key={pillar}
                       className="border border-border px-3 py-2.5 text-center text-[0.6rem] tracking-[0.2em] text-gold-contrast uppercase dark:text-gold-light"
                    >
                      {pillar}
                    </span>
                  ),
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsSection />

      <section className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal kind="right" className="lg:order-2">
            <div>
              <p className="label-eyebrow">Meet the Founder</p>
              <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-4xl">
                Utkarsh Banerjee
              </h2>
              <p className="mt-3 text-xs tracking-[0.26em] text-muted-foreground uppercase">
                Founder &amp; Creative Photographer
              </p>
              <div className="gold-hairline mt-7 max-w-[160px]" />
              <p className="mt-7 text-sm leading-relaxed text-muted-foreground sm:text-base">
                What started as a borrowed camera and a curiosity about light became a full studio
                practice. Over years of weddings, celebrations and portrait sessions, Utkarsh built
                a way of working that is calm on set and cinematic in the edit.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                His vision is unhurried: understand the people first, then photograph them.
                Direction is gentle, coverage is thorough, and the result is a body of work that
                feels lived-in rather than staged — a passion for storytelling carried in every
                frame.
              </p>
              <BrandLink to="/contact" className="mt-10">
                Work With Us
              </BrandLink>
            </div>
          </Reveal>
          <Reveal kind="left" className="lg:order-1">
            <div className="relative">
              <div className="absolute -inset-3 border border-gold/35 sm:-inset-5" />
              <img
                src={founder}
                alt="Portrait of the founder of UB Capture Photography holding a camera"
                width={1024}
                height={1280}
                loading="lazy"
                decoding="async"
                className="relative w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dark-surface border-y border-border bg-ink">
        <div className="mx-auto max-w-5xl px-5 py-24 lg:px-8 lg:py-32">
          <SectionHeading eyebrow="Milestones" title="Our Journey" />
          <ol className="relative mt-16 border-l border-border pl-8 sm:pl-12">
            {timeline.map((item, i) => (
              <Reveal key={item.year} as="li" kind="right" delay={i * 70} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[2.28rem] top-1.5 size-2.5 rounded-full bg-gold sm:-left-[3.28rem]" />
                <p className="font-[family-name:var(--font-display)] text-2xl text-gold sm:text-3xl">
                  {item.year}
                </p>
                <h3 className="mt-2 text-lg tracking-tight">{item.title}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </>
  );
}
