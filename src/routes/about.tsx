import { createFileRoute } from "@tanstack/react-router";
import aboutMain from "@/assets/about-main.jpg";
import founder from "@/assets/founder-utkarsh.webp.asset.json";
import bannerPalace from "@/assets/banner-palace-couple.jpg.asset.json";
import { BrandLink } from "@/components/BrandButton";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { StatsSection } from "@/components/StatsSection";
import { hostedAssetUrl } from "@/lib/utils";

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
        image={hostedAssetUrl(bannerPalace.url)}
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
              <div className="mt-8 inline-flex items-center gap-4 border border-gold/45 bg-gold/10 px-5 py-3">
                <span className="text-gold-gradient font-[family-name:var(--font-display)] text-3xl">
                  15+
                </span>
                <span className="text-[0.68rem] leading-snug tracking-[0.24em] text-foreground/85 uppercase">
                  Years of
                  <br />
                  Experience
                </span>
              </div>
              <BrandLink to="/contact" className="mt-10 block w-fit">
                Work With Us
              </BrandLink>
            </div>
          </Reveal>
          <Reveal kind="left" className="lg:order-1">
            <div className="relative">
              <div className="absolute -inset-3 border border-gold/35 sm:-inset-5" />
              <img
                src={hostedAssetUrl(founder.url)}
                alt="Portrait of Utkarsh Banerjee, founder of UB Capture Photography, in a dark suit"
                width={1280}
                height={1920}
                loading="lazy"
                decoding="async"
                className="relative w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
