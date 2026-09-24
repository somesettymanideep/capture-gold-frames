import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroOne from "@/assets/hero-1.jpg";
import heroTwo from "@/assets/hero-2.jpg";
import heroThree from "@/assets/hero-3.jpg";
import galOne from "@/assets/gal-1.jpg";
import galTwo from "@/assets/gal-2.jpg";
import galThree from "@/assets/gal-3.jpg";
import galFour from "@/assets/gal-4.jpg";
import galFive from "@/assets/gal-5.jpg";
import svcCandid from "@/assets/svc-candid.jpg";
import svcCinematic from "@/assets/svc-cinematic.jpg";
import svcEvent from "@/assets/svc-event.jpg";
import svcPortrait from "@/assets/svc-portrait.jpg";
import svcPrewedding from "@/assets/svc-prewedding.jpg";
import svcWedding from "@/assets/svc-wedding.jpg";
import { BrandAnchor, BrandLink } from "@/components/BrandButton";
import { Reveal } from "@/components/Reveal";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const slides = [heroOne, svcWedding, galOne, heroThree];
const slideAlts = [
  "Bride and groom framed by a glowing wedding arch",
  "Wedding rings exchanged in warm candlelight",
  "Bridal details with jewellery and roses",
  "Wedding guests celebrating beneath golden lights",
];

export const serviceCatalogue = [
  { slug: "wedding", title: "Wedding Photography", short: "A complete visual story of your celebration.", image: svcWedding },
  { slug: "pre-wedding", title: "Pre-Wedding Photography", short: "Cinematic portraits shaped around your connection.", image: svcPrewedding },
  { slug: "portrait", title: "Portrait Photography", short: "Elegant, character-led portraiture.", image: svcPortrait },
  { slug: "baby-kids", title: "Baby & Kids Photography", short: "Joyful little chapters, naturally preserved.", image: galFour },
  { slug: "maternity", title: "Maternity Photography", short: "Quiet, graceful portraits of a new beginning.", image: galOne },
  { slug: "birthday", title: "Birthday Photography", short: "Lively celebrations and meaningful details.", image: heroThree },
  { slug: "event", title: "Event Photography", short: "Polished coverage with atmosphere and energy.", image: svcEvent },
  { slug: "food", title: "Food Photography", short: "Rich, considered imagery made to invite.", image: galFive },
  { slug: "corporate", title: "Corporate Photography", short: "Professional stories with a human point of view.", image: svcPortrait },
  { slug: "real-estate", title: "Real Estate Photography", short: "Architecture presented with light and precision.", image: galThree },
  { slug: "traditional", title: "Traditional Photography", short: "Classic coverage for every essential moment.", image: svcCandid },
  { slug: "drone", title: "Drone Photography", short: "A cinematic perspective from above.", image: svcCinematic },
] as const;

const introLines = [
  "Your wedding day is filled with moments that happen only once.",
  "We capture the emotions, details and people that make your celebration unique.",
  "From intimate expressions to grand celebrations, every frame is carefully composed.",
  "Our photography combines authentic storytelling with timeless visual style.",
  "We focus on natural emotions while creating beautifully crafted portraits.",
  "The result is a collection that lets you relive your story for years to come.",
];

const highlights = [
  ["Authentic Emotions", "Real expressions and genuine moments, observed with patience."],
  ["Timeless Portraits", "Elegant portraits designed to live beautifully beyond trends."],
  ["Details That Matter", "From rings and décor to the smallest emotional gestures."],
  ["Candid Moments", "Natural photographs captured without interrupting the moment."],
  ["Story-Driven Frames", "A considered visual narrative of your complete celebration."],
];

const process = [
  ["Consultation", "We begin by understanding your vision, people and priorities."],
  ["Planning", "Together, we shape locations, timelines and our visual approach."],
  ["Capture", "We preserve genuine emotions and important details as they unfold."],
  ["Curation", "Every strongest frame is selected and professionally refined."],
  ["Delivery", "Your memories arrive as one beautifully curated collection."],
];

const consultationMessage =
  "Hello U.B Capture Photography, I would like to book a consultation for your photography services.";

function ConsultationActions({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("flex gap-3", compact ? "flex-col" : "flex-col sm:flex-row")}>
      <BrandLink to="/contact" className="w-full">Book a Consultation</BrandLink>
      <BrandAnchor
        href={whatsappLink(consultationMessage)}
        target="_blank"
        rel="noreferrer"
        variant="outline"
        className="w-full"
      >
        <MessageCircle className="size-4" />
        WhatsApp Us
      </BrandAnchor>
    </div>
  );
}

function ServiceSlider({ title }: { title: string }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (direction: number) => {
    setIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section
      className="service-slider cinematic-theme relative aspect-[4/5] min-h-[580px] overflow-hidden sm:aspect-[16/10] lg:min-h-0"
      aria-label={`${title} gallery`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        if (start !== null && end !== undefined && Math.abs(end - start) > 48) move(end < start ? 1 : -1);
        touchStart.current = null;
      }}
    >
      {slides.map((image, slideIndex) => (
        <div
          key={image}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-out",
            slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          aria-hidden={slideIndex !== index}
        >
          <img
            src={image}
            alt={slideAlts[slideIndex] ?? `${title} celebration`}
            width={1920}
            height={1088}
            fetchPriority={slideIndex === 0 ? "high" : "low"}
            loading={slideIndex === 0 ? "eager" : "lazy"}
            decoding="async"
            className={cn("h-full w-full object-cover", slideIndex === index && "animate-service-frame")}
          />
        </div>
      ))}
      <div className="service-grain pointer-events-none absolute inset-0" />
      <div className="image-overlay-gradient absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-10 lg:p-12">
        <p className="label-eyebrow">01 / Wedding</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-none text-foreground uppercase sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-sm tracking-[0.18em] text-muted-foreground uppercase sm:text-base">
          Every moment deserves to be remembered.
        </p>
        <div className="mt-8 flex items-center justify-between gap-5 border-t border-border pt-5">
          <div className="flex flex-1 gap-2" aria-label="Slide progress">
            {slides.map((image, slideIndex) => (
              <button
                key={image}
                type="button"
                onClick={() => setIndex(slideIndex)}
                aria-label={`Show image ${slideIndex + 1}`}
                className="group flex h-8 flex-1 items-center rounded-[25px]"
              >
                <span className={cn("h-px w-full transition-colors duration-500", slideIndex === index ? "bg-gold" : "bg-foreground/30 group-hover:bg-gold/70")} />
              </button>
            ))}
          </div>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="grid size-11 place-items-center rounded-[25px] border border-border text-foreground transition-colors hover:border-gold hover:text-gold">
              <ArrowLeft className="size-4" />
            </button>
            <button type="button" onClick={() => move(1)} aria-label="Next image" className="grid size-11 place-items-center rounded-[25px] border border-border text-foreground transition-colors hover:border-gold hover:text-gold">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesNavigation({ activeSlug }: { activeSlug: string }) {
  return (
    <nav aria-label="Photography services">
      <p className="label-eyebrow mb-6">Our Services</p>
      <ol>
        {serviceCatalogue.map((service, index) => {
          const active = service.slug === activeSlug;
          return (
            <li key={service.slug}>
              <Link
                to="/services/$serviceId"
                params={{ serviceId: service.slug }}
                className={cn(
                  "group grid grid-cols-[2rem_1fr_auto] items-center gap-2 border-l py-3 pl-4 transition-all duration-500",
                  active ? "border-gold bg-gold/8 text-gold" : "border-border text-muted-foreground hover:border-gold/50 hover:text-foreground",
                )}
              >
                <span className="text-[0.6rem] tracking-[0.16em]">{String(index + 1).padStart(2, "0")}</span>
                <span className={cn("text-[0.68rem] tracking-[0.12em] uppercase", active && "text-[0.72rem]")}>{service.title}</span>
                <ArrowRight className={cn("size-3 opacity-0 transition-all", active && "translate-x-0 opacity-100", !active && "-translate-x-1 group-hover:translate-x-0 group-hover:opacity-100")} />
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function MobileServiceMenu({ activeSlug }: { activeSlug: string }) {
  return (
    <nav aria-label="Photography services" className="border-y border-border bg-background lg:hidden">
      <div className="flex snap-x gap-7 overflow-x-auto px-5 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {serviceCatalogue.map((service) => (
          <Link
            key={service.slug}
            to="/services/$serviceId"
            params={{ serviceId: service.slug }}
            className={cn(
              "shrink-0 snap-start border-b pb-2 text-[0.65rem] tracking-[0.18em] uppercase",
              service.slug === activeSlug ? "border-gold text-gold-contrast" : "border-transparent text-muted-foreground",
            )}
          >
            {service.title.replace(" Photography", "")}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const active = serviceCatalogue.find((service) => service.slug === serviceId) ?? serviceCatalogue[0];
  const title = active?.title ?? "Wedding Photography";
  const activeSlug = active?.slug ?? "wedding";
  const related = serviceCatalogue.filter((service) => service.slug !== activeSlug).slice(0, 3);

  return (
    <div className="bg-background pb-24 pt-[68px] sm:pt-[80px]">
      <MobileServiceMenu activeSlug={activeSlug} />
      <div className="mx-auto max-w-[1440px] px-0 lg:px-8 xl:px-10">
        <div className="grid items-start lg:grid-cols-[minmax(0,3fr)_minmax(260px,1fr)] lg:gap-10 xl:gap-14">
          <article className="min-w-0">
            <ServiceSlider title={title} />

            <section className="px-5 py-24 sm:px-8 lg:px-0 lg:py-32">
              <Reveal><p className="label-eyebrow">The Story</p></Reveal>
              <Reveal delay={70}>
                <h2 className="mt-5 max-w-4xl text-4xl leading-[1.08] uppercase sm:text-5xl lg:text-6xl">
                  Capturing the moments<br />that matter most.
                </h2>
              </Reveal>
              <div className="mt-10 max-w-3xl space-y-4 border-l border-gold/40 pl-6 sm:pl-8">
                {introLines.map((line, index) => (
                  <Reveal key={line} delay={index * 70}>
                    <p className="text-base leading-8 text-muted-foreground sm:text-lg">{line}</p>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={420} className="mt-10 lg:hidden">
                <div className="border-y border-border py-8">
                  <p className="label-eyebrow mb-5">Begin Your Story</p>
                  <ConsultationActions />
                </div>
              </Reveal>
            </section>

            <section className="dark-surface bg-ink px-5 py-24 sm:px-8 lg:px-12 lg:py-28">
              <Reveal><p className="label-eyebrow">What We Capture</p></Reveal>
              <Reveal delay={70}><h2 className="mt-5 text-4xl uppercase sm:text-5xl">Honest. Artful. Enduring.</h2></Reveal>
              <div className="mt-14 grid gap-x-10 sm:grid-cols-2">
                {highlights.map(([heading, text], index) => (
                  <Reveal key={heading} delay={(index % 2) * 100} className={cn("border-t border-border py-8", index === highlights.length - 1 && "sm:col-span-2 sm:max-w-[50%]")}>
                    <div className="flex gap-5">
                      <span className="pt-1 text-[0.62rem] tracking-[0.2em] text-gold">{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <h3 className="text-lg tracking-[0.08em] uppercase">{heading}</h3>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <Reveal kind="scale" className="service-story relative mx-5 my-24 min-h-[620px] overflow-hidden sm:mx-8 lg:-mx-5 lg:my-32">
              <img src={heroTwo} alt="Newlywed couple sharing a quiet moment at dusk" width={1920} height={1088} loading="lazy" decoding="async" className="service-story-image absolute inset-0 h-[112%] w-full object-cover" />
              <div className="image-overlay-gradient absolute inset-0" />
              <div className="cinematic-theme absolute inset-x-0 bottom-0 p-8 sm:p-12 lg:p-16">
                <p className="label-eyebrow">Unscripted Beauty</p>
                <h2 className="mt-5 text-4xl leading-tight uppercase sm:text-5xl lg:text-6xl">The moments<br />between the moments.</h2>
              </div>
            </Reveal>

            <section className="px-5 py-8 sm:px-8 lg:px-0 lg:py-12">
              <Reveal><p className="label-eyebrow">The Experience</p></Reveal>
              <Reveal delay={70}><h2 className="mt-5 text-4xl uppercase sm:text-5xl">From vision to heirloom.</h2></Reveal>
              <div className="relative mt-14 max-w-3xl before:absolute before:bottom-5 before:left-[1.35rem] before:top-5 before:w-px before:bg-gold/40">
                {process.map(([heading, text], index) => (
                  <Reveal key={heading} delay={index * 80} className="relative grid grid-cols-[2.75rem_1fr] gap-6 pb-12 last:pb-0">
                    <span className="relative z-10 grid size-11 place-items-center rounded-[25px] border border-gold bg-background text-[0.6rem] text-gold-contrast">{String(index + 1).padStart(2, "0")}</span>
                    <div className="pt-2">
                      <h3 className="text-lg tracking-[0.1em] uppercase">{heading}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="px-5 py-24 sm:px-8 lg:px-0 lg:py-32">
              <Reveal><p className="label-eyebrow">Selected Frames</p></Reveal>
              <Reveal delay={70}><h2 className="mt-5 text-4xl uppercase sm:text-5xl">A celebration, composed.</h2></Reveal>
              <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] lg:grid-cols-12">
                {[
                  [galOne, "Bridal jewellery and floral details", "The Details", "col-span-1 row-span-2 lg:col-span-4"],
                  [galThree, "Couple beneath glowing celebration lights", "The Connection", "col-span-1 lg:col-span-8"],
                  [galFive, "Golden wedding stage and floral décor", "The Setting", "col-span-1 lg:col-span-5"],
                  [galTwo, "Groom preparing in soft window light", "The Preparation", "col-span-1 row-span-2 lg:col-span-3"],
                  [galFour, "Child laughing during a wedding celebration", "The Joy", "col-span-1 lg:col-span-4"],
                ].map(([image, alt, label, placement], index) => (
                  <Reveal key={image} kind="scale" delay={(index % 3) * 70} className={cn("group relative min-h-0 overflow-hidden", placement)}>
                    <img src={image} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                    <div className="image-overlay absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="cinematic-theme absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="text-[0.65rem] tracking-[0.2em] text-gold uppercase">{label}</span>
                      <ArrowRight className="size-4 text-gold" />
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="dark-surface relative overflow-hidden border-y border-gold/30 bg-ink px-5 py-24 text-center sm:px-8 lg:py-28">
              <div className="gold-animated-border absolute inset-x-0 top-0 h-px" />
              <Reveal><p className="label-eyebrow">Your Chapter</p></Reveal>
              <Reveal delay={70}><h2 className="mt-5 text-4xl uppercase sm:text-5xl lg:text-6xl">Ready to create<br />your story?</h2></Reveal>
              <Reveal delay={140}><p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground">Let's talk about your vision and create photographs that feel as unforgettable as the moment itself.</p></Reveal>
              <Reveal delay={210} className="mx-auto mt-10 max-w-xl"><ConsultationActions /></Reveal>
            </section>

            <section className="px-5 py-24 sm:px-8 lg:px-0 lg:py-32">
              <Reveal><p className="label-eyebrow">Continue Exploring</p></Reveal>
              <Reveal delay={70}><h2 className="mt-5 text-4xl uppercase sm:text-5xl">Explore other services.</h2></Reveal>
              <div className="mt-14 grid gap-5 sm:grid-cols-3">
                {related.map((service, index) => (
                  <Reveal key={service.slug} delay={index * 80}>
                    <Link to="/services/$serviceId" params={{ serviceId: service.slug }} className="group block border border-border bg-card">
                      <div className="aspect-[4/5] overflow-hidden">
                        <img src={service.image} alt={service.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                      </div>
                      <div className="p-6">
                        <span className="text-[0.6rem] tracking-[0.2em] text-gold-contrast">{String(index + 2).padStart(2, "0")}</span>
                        <h3 className="mt-3 text-xl">{service.title}</h3>
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.short}</p>
                        <span className="mt-6 flex items-center gap-3 text-[0.65rem] tracking-[0.18em] text-gold-contrast uppercase after:h-px after:w-8 after:bg-gold after:transition-[width] after:duration-500 group-hover:after:w-14">Explore <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" /></span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </section>
          </article>

          <aside className="sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto border-l border-border pl-8 pr-2 [scrollbar-width:thin] lg:block">
            <ServicesNavigation activeSlug={activeSlug} />
            <div className="mt-8 border-t border-gold/35 pt-8">
              <p className="label-eyebrow">Let's Capture</p>
              <h2 className="mt-4 text-3xl leading-tight uppercase">Your story.</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">Have a project or special moment coming up? Let's create something timeless together.</p>
              <div className="mt-6"><ConsultationActions compact /></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
