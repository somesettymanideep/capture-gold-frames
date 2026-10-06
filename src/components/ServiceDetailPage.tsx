import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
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
import logo from "@/assets/ub-capture-logo.png.asset.json";
import { BrandAnchor, BrandLink } from "@/components/BrandButton";
import { Reveal } from "@/components/Reveal";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/lib/utils";

const slideAlts = [
  "Bride and groom sharing a quiet wedding moment",
  "Wedding rings exchanged in warm candlelight",
  "Bridal details with jewellery and roses",
  "Wedding celebration beneath golden lights",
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
  ["Authentic Emotions", "Real expressions and genuine moments."],
  ["Timeless Portraits", "Elegant portraits designed to live beyond trends."],
  ["Details That Matter", "The smallest emotional details, carefully seen."],
  ["Candid Moments", "Natural photographs captured without forced poses."],
  ["Story-Driven Frames", "A visual narrative of your complete celebration."],
];

const process = [
  ["Consultation", "Understand your vision and requirements."],
  ["Planning", "Plan locations, timelines and approach."],
  ["Capture", "Capture genuine emotions and important details."],
  ["Curation", "Select and professionally refine the strongest frames."],
  ["Delivery", "Your memories in a beautifully curated collection."],
];

const consultationMessage =
  "Hello U.B Capture Photography, I would like to book a consultation for your photography services.";

function ConsultationActions({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("flex gap-2", compact ? "flex-col" : "flex-col sm:flex-row")}> 
      <BrandLink to="/contact" size="sm" className="w-full whitespace-nowrap">Book a Consultation <ArrowRight className="size-3" /></BrandLink>
      <BrandAnchor href={whatsappLink(consultationMessage)} target="_blank" rel="noreferrer" variant="outline" size="sm" className="w-full whitespace-nowrap">
        <WhatsAppIcon className="size-3.5 text-[#25D366]" /> WhatsApp Us
      </BrandAnchor>
    </div>
  );
}

function ServiceSlider({ title, activeImage, serviceNumber }: { title: string; activeImage: string; serviceNumber: number }) {
  const images = Array.from(new Set([activeImage, heroOne, galOne, heroThree])).slice(0, 4);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % images.length), 6500);
    return () => window.clearInterval(timer);
  }, [images.length, paused]);

  const move = (direction: number) => setIndex((current) => (current + direction + images.length) % images.length);

  return (
    <section
      className="service-slider cinematic-theme relative h-[560px] w-full overflow-hidden border-b border-gold/30 sm:h-[610px] lg:h-[430px]"
      aria-label={`${title} gallery`}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}
      onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        const end = event.changedTouches[0]?.clientX;
        if (start !== null && end !== undefined && Math.abs(end - start) > 48) move(end < start ? 1 : -1);
        touchStart.current = null;
      }}
    >
      {images.map((image, slideIndex) => (
        <div key={image} className={cn("absolute inset-0 transition-opacity duration-[1400ms] ease-out", slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0")} aria-hidden={slideIndex !== index}>
          <img src={image} alt={slideAlts[slideIndex] ?? `${title} celebration`} width={1920} height={1088} fetchPriority={slideIndex === 0 ? "high" : "low"} loading={slideIndex === 0 ? "eager" : "lazy"} decoding="async" className={cn("h-full w-full object-cover object-center", slideIndex === index && "animate-service-frame")} />
        </div>
      ))}
      <div className="service-grain pointer-events-none absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ink)_0%,color-mix(in_oklab,var(--ink)_78%,transparent)_34%,transparent_70%,color-mix(in_oklab,var(--ink)_38%,transparent)_100%)]" />

      <div className="absolute inset-y-0 left-0 z-10 flex w-full flex-col justify-center px-7 pb-16 sm:px-12 lg:w-[62%] lg:px-12 lg:pb-8">
        <p className="label-eyebrow">{String(serviceNumber).padStart(2, "0")} / {String(serviceCatalogue.length).padStart(2, "0")} &nbsp; {title.replace(" Photography", "")}</p>
        <h1 className="mt-5 max-w-xl text-4xl leading-[0.95] text-foreground uppercase sm:text-6xl lg:text-5xl xl:text-6xl">{title}</h1>
        <p className="mt-5 text-[0.66rem] font-medium tracking-[0.16em] text-gold uppercase sm:text-xs">Every moment deserves to be remembered.</p>
      </div>

      <div className="absolute bottom-6 left-7 z-20 flex items-center gap-5 sm:left-12 lg:bottom-8">
        <button type="button" onClick={() => move(-1)} aria-label="Previous image" className="grid size-10 place-items-center rounded-[25px] border border-foreground/35 text-foreground transition-colors hover:border-gold hover:text-gold"><ArrowLeft className="size-4" /></button>
        <div className="flex gap-2" aria-label="Slide progress">
          {images.map((image, slideIndex) => (
            <button key={image} type="button" onClick={() => setIndex(slideIndex)} aria-label={`Show image ${slideIndex + 1}`} className="flex h-8 items-center rounded-[25px]">
              <span className={cn("h-px transition-[width,background-color] duration-500", slideIndex === index ? "w-10 bg-gold" : "w-5 bg-foreground/40 hover:bg-gold/70")} />
            </button>
          ))}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next image" className="grid size-10 place-items-center rounded-[25px] border border-foreground/35 text-foreground transition-colors hover:border-gold hover:text-gold"><ArrowRight className="size-4" /></button>
      </div>

      <div className="absolute bottom-5 right-5 z-20 hidden w-14 flex-col gap-2 lg:flex">
        {images.map((image, slideIndex) => (
          <button key={image} type="button" onClick={() => setIndex(slideIndex)} aria-label={`Show image ${slideIndex + 1}`} className={cn("h-14 overflow-hidden rounded-[2px] border transition-colors", slideIndex === index ? "border-gold" : "border-foreground/20 hover:border-gold/60")}>
            <img src={image} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}

function ServicesNavigation({ activeSlug }: { activeSlug: string }) {
  return (
    <nav aria-label="Photography services">
      <h2 className="border-b border-border pb-5 text-xl uppercase">Our Services</h2>
      <ol className="mt-2">
        {serviceCatalogue.map((service, index) => {
          const active = service.slug === activeSlug;
          return (
            <li key={service.slug}>
              <Link to="/services/$serviceId" params={{ serviceId: service.slug }} className={cn("group grid min-h-12 grid-cols-[2rem_1fr_auto] items-center gap-2 border-b border-border px-3 transition-all duration-500", active ? "border-l-4 border-l-gold bg-gold/10 text-gold" : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground")}>
                <span className="text-[0.62rem] tracking-[0.14em]">{String(index + 1).padStart(2, "0")}</span>
                <span className={cn("text-[0.66rem] tracking-[0.04em] uppercase", active && "font-medium")}>{service.title}</span>
                {active ? <span className="text-[0.5rem] tracking-[0.14em] uppercase">Active</span> : <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ServiceBreadcrumb({ title, image }: { title: string; image: string }) {
  const itemClass = "text-foreground/75 transition-colors hover:text-gold";
  return (
    <nav aria-label="Breadcrumb" className="cinematic-theme relative overflow-hidden border-b border-gold/25 bg-ink">
      <img src={image} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="image-overlay-gradient absolute inset-0" />
      <div className="relative z-10 mx-auto flex max-w-[1512px] flex-col gap-4 px-4 py-9 sm:px-6 sm:py-11 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <ol className="flex flex-wrap items-center gap-2 text-[0.62rem] tracking-[0.18em] uppercase sm:text-[0.68rem]">
          <li><Link to="/" className={itemClass}>Home</Link></li>
          <li aria-hidden="true" className="text-gold/70"><ChevronRight className="size-3" /></li>
          <li><Link to="/services" className={itemClass}>Services</Link></li>
          <li aria-hidden="true" className="text-gold/70"><ChevronRight className="size-3" /></li>
          <li aria-current="page" className="text-gold">{title}</li>
        </ol>
        <Link to="/portfolio" className="group flex w-fit items-center gap-2 text-[0.62rem] tracking-[0.18em] text-gold uppercase sm:text-[0.68rem]">
          View Portfolio <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </nav>
  );
}

function MobileServiceMenu({ activeSlug }: { activeSlug: string }) {
  return (
    <nav aria-label="Photography services" className="dark-surface border-b border-gold/25 bg-ink lg:hidden">
      <div className="flex snap-x gap-7 overflow-x-auto px-5 py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {serviceCatalogue.map((service) => (
          <Link key={service.slug} to="/services/$serviceId" params={{ serviceId: service.slug }} className={cn("shrink-0 snap-start border-b pb-2 text-[0.62rem] tracking-[0.16em] uppercase", service.slug === activeSlug ? "border-gold text-gold" : "border-transparent text-muted-foreground")}>
            {service.title.replace(" Photography", "")}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const active = serviceCatalogue.find((service) => service.slug === serviceId) ?? serviceCatalogue[0];
  const title = active.title;
  const activeSlug = active.slug;
  const serviceNumber = serviceCatalogue.findIndex((service) => service.slug === activeSlug) + 1;
  const related = serviceCatalogue.filter((service) => service.slug !== activeSlug).slice(0, 3);

  return (
    <div className="dark-surface overflow-x-clip bg-ink pt-[68px] sm:pt-[80px]">
      <ServiceBreadcrumb title={title} image={svcCinematic} />
      <MobileServiceMenu activeSlug={activeSlug} />
      <div className="mx-auto max-w-[1512px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-[1440px] border-x border-gold/25">
        <div className="grid items-start lg:grid-cols-[minmax(0,3.22fr)_minmax(285px,1fr)]">
          <article className="min-w-0 border-gold/25 lg:border-r">
            <ServiceSlider title={title} activeImage={active.image} serviceNumber={serviceNumber} />

            <section className="grid border-b border-border lg:grid-cols-[1.12fr_.88fr]">
              <div className="px-6 py-12 sm:px-10 lg:px-12 lg:py-8">
                <Reveal><h2 className="max-w-xl text-3xl leading-[1.02] uppercase sm:text-4xl">Capturing the moments<br />that matter most.</h2></Reveal>
                <div className="mt-6 max-w-2xl space-y-1.5">
                  {introLines.map((line, index) => <Reveal key={line} delay={index * 55}><p className="text-[0.76rem] leading-5 text-muted-foreground sm:text-sm sm:leading-6">{line}</p></Reveal>)}
                </div>
                <Reveal delay={360} className="mt-8 lg:hidden"><ConsultationActions /></Reveal>
              </div>
              <Reveal kind="right" className="relative min-h-72 overflow-hidden border-t border-border lg:min-h-0 lg:border-l lg:border-t-0">
                <img src={galOne} alt="Bride's hands decorated with traditional henna and jewellery" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
                <div className="image-overlay-gradient absolute inset-0" />
                <img src={logo.url} alt="" className="absolute left-1/2 top-1/2 w-20 -translate-x-1/2 -translate-y-1/2 opacity-80" />
                <p className="absolute bottom-6 left-6 font-[family-name:var(--font-display)] text-lg italic text-foreground">Real Emotions.<br />Timeless Frames.</p>
              </Reveal>
            </section>

            <section className="border-b border-border px-6 py-9 sm:px-10 lg:px-12 lg:py-7">
              <Reveal><div className="flex items-center gap-5"><h2 className="shrink-0 text-xl uppercase sm:text-2xl">What We Capture</h2><span className="h-px flex-1 bg-gold/55" /></div></Reveal>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-5">
                {highlights.map(([heading, text], index) => (
                  <Reveal key={heading} delay={index * 65} className="border-b border-border py-5 sm:px-5 sm:first:pl-0 lg:border-b-0 lg:border-r lg:py-0 lg:last:border-r-0">
                    <span className="text-lg text-gold">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 text-xs tracking-[0.07em] uppercase">{heading}</h3>
                    <p className="mt-2 text-[0.64rem] leading-4 text-muted-foreground">{text}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <Reveal kind="scale" className="service-story relative min-h-[230px] overflow-hidden border-b border-gold/25 sm:min-h-[280px] lg:min-h-[210px]">
              <img src={heroTwo} alt="Newlywed couple sharing a quiet moment at dusk" width={1920} height={1088} loading="lazy" decoding="async" className="service-story-image absolute inset-0 h-[112%] w-full object-cover" />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--ink)_88%,transparent),color-mix(in_oklab,var(--ink)_28%,transparent),transparent)]" />
              <div className="absolute inset-y-0 left-0 flex items-center px-8 sm:px-12">
                <h2 className="text-3xl leading-[0.98] uppercase sm:text-4xl">The moments<br />between the moments.</h2>
              </div>
            </Reveal>

            <section className="border-b border-border px-6 py-12 sm:px-10 lg:px-12 lg:py-8">
              <Reveal><h2 className="text-xl uppercase sm:text-2xl">The Experience</h2></Reveal>
              <div className="relative mt-8 grid gap-8 before:absolute before:left-4 before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-gold/55 lg:grid-cols-5 lg:gap-0 lg:before:left-5 lg:before:right-5 lg:before:top-4 lg:before:h-px lg:before:w-auto">
                {process.map(([heading, text], index) => (
                  <Reveal key={heading} delay={index * 65} className="relative grid grid-cols-[2rem_1fr] gap-5 pl-0 lg:block lg:border-r lg:border-border lg:px-5 lg:first:pl-0 lg:last:border-r-0">
                    <span className="relative z-10 grid size-8 place-items-center rounded-[25px] border border-gold bg-ink text-[0.55rem] text-gold">{String(index + 1).padStart(2, "0")}</span>
                    <div className="lg:mt-6">
                      <h3 className="text-[0.68rem] tracking-[0.09em] uppercase">{heading}</h3>
                      <p className="mt-2 text-[0.62rem] leading-4 text-muted-foreground">{text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="border-b border-border px-6 py-12 sm:px-10 lg:px-12 lg:py-8">
              <Reveal><div className="flex items-end justify-between gap-5"><h2 className="text-xl uppercase sm:text-2xl">More Moments From Our Journey</h2><Link to="/portfolio" className="hidden items-center gap-2 text-[0.56rem] tracking-[0.14em] text-gold uppercase sm:flex">View Full Gallery <ArrowRight className="size-3" /></Link></div></Reveal>
              <div className="mt-6 grid auto-rows-[115px] grid-cols-2 gap-2 sm:auto-rows-[150px] sm:grid-cols-12">
                {[
                  [galOne, "Bridal jewellery and floral details", "The Details", "row-span-2 sm:col-span-4"],
                  [galTwo, "Groom preparing in soft window light", "The Preparation", "sm:col-span-4"],
                  [galFive, "Golden wedding stage and floral décor", "The Setting", "sm:col-span-4"],
                  [galThree, "Couple beneath glowing celebration lights", "The Connection", "sm:col-span-5"],
                  [galFour, "Child laughing during a celebration", "The Joy", "sm:col-span-3"],
                ].map(([image, alt, label, placement], index) => (
                  <Reveal key={image} kind="scale" delay={(index % 3) * 60} className={cn("group relative min-h-0 overflow-hidden border border-border", placement)}>
                    <img src={image} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                    <div className="image-overlay absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-center justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"><span className="text-[0.58rem] tracking-[0.18em] text-gold uppercase">{label}</span><ArrowUpRight className="size-4 text-gold" /></div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="relative mx-6 my-7 overflow-hidden border border-gold/55 px-6 py-7 sm:mx-10 lg:mx-12 lg:grid lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:gap-8 lg:px-10">
              <div className="gold-animated-border absolute inset-x-0 top-0 h-px" />
              <img src={heroThree} alt="Wedding couple in cinematic silhouette" loading="lazy" decoding="async" className="absolute inset-0 h-full w-[38%] object-cover opacity-35 [mask-image:linear-gradient(to_right,black,transparent)]" />
              <Reveal className="relative"><h2 className="text-3xl leading-none uppercase sm:text-4xl">Ready to create<br />your story?</h2></Reveal>
              <Reveal delay={80} className="relative mt-6 lg:mt-0"><p className="mb-5 text-xs leading-5 text-muted-foreground">Let's talk about your vision and create photographs that feel as unforgettable as the moment itself.</p><ConsultationActions /></Reveal>
            </section>

            <section className="border-t border-border px-6 py-12 sm:px-10 lg:px-12 lg:py-8">
              <Reveal><h2 className="text-xl uppercase sm:text-2xl">Explore Other Services</h2></Reveal>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {related.map((service, index) => (
                  <Reveal key={service.slug} delay={index * 70}>
                    <Link to="/services/$serviceId" params={{ serviceId: service.slug }} className="group grid min-h-36 grid-cols-[42%_1fr] border border-border bg-card/20">
                      <div className="overflow-hidden"><img src={service.image} alt={service.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" /></div>
                      <div className="flex flex-col p-4"><span className="text-[0.56rem] tracking-[0.18em] text-gold">{String(index + 2).padStart(2, "0")}</span><h3 className="mt-2 text-sm uppercase">{service.title}</h3><p className="mt-2 line-clamp-2 text-[0.6rem] leading-4 text-muted-foreground">{service.short}</p><span className="mt-auto flex items-center gap-2 pt-4 text-[0.56rem] tracking-[0.16em] text-gold uppercase">Explore <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" /></span></div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </section>
          </article>

          <aside className="sticky top-20 hidden max-h-[calc(100vh-5rem)] overflow-y-auto bg-ink px-7 py-7 [scrollbar-color:var(--gold)_transparent] [scrollbar-width:thin] lg:block">
            <ServicesNavigation activeSlug={activeSlug} />
            <div className="mt-7 border border-gold/65 p-6">
              <h2 className="text-2xl leading-[1.02] uppercase">Let's Capture<br />Your Story.</h2>
              <p className="mt-5 text-[0.68rem] leading-5 text-muted-foreground">Have a photography project or special moment coming up? Let's create something timeless together.</p>
              <div className="mt-6"><ConsultationActions compact /></div>
            </div>
          </aside>
          </div>
        </div>
      </div>
    </div>
  );
}