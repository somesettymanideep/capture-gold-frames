import { useCallback, useEffect, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { BrandLink } from "@/components/BrandButton";
import { HeroRipple } from "@/components/HeroRipple";
import { heroSlides } from "@/lib/site";
import { cn } from "@/lib/utils";


const DURATION = 7000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex((next + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, DURATION);
    return () => window.clearInterval(timer);
  }, [index]);

  const slide = heroSlides[index]!;

  return (
    <section
      aria-label="Featured photography"
      className="cinematic-theme relative h-[100svh] min-h-[600px] w-full overflow-hidden"
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]!.clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const delta = e.changedTouches[0]!.clientX - touchStart.current;
        if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
        touchStart.current = null;
      }}
    >
      {heroSlides.map((slide, i) => (
        <div
          key={slide.heading}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-out",
            i === index ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          aria-hidden={i !== index}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            width={1920}
            height={1088}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "low"}
            decoding="async"
            className={cn(
              "h-full w-full object-cover",
              i === index && "animate-ken-burns",
            )}
          />
        </div>
      ))}

      <ClientOnly fallback={null}>
        <HeroRipple src={slide.image} swapKey={index} />
      </ClientOnly>

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 md:pl-16 lg:px-8 lg:pl-20">
        <div key={index} className="max-w-2xl">
          <div className="animate-gold-sweep h-px w-24 bg-gold" />
          <h1 className="hero-heading animate-fade-up mt-6 text-4xl text-foreground sm:text-5xl md:text-6xl lg:text-[4.2rem]">
            {slide.heading}
          </h1>
          <p
            className="hero-subheading animate-fade-up mt-8 max-w-xl text-sm text-muted-foreground sm:text-base"
            style={{ animationDelay: "140ms" }}
          >
            {slide.description}
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-wrap gap-4"
            style={{ animationDelay: "260ms" }}
          >
            <BrandLink
              to={slide.primary.to}
              className="shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            >
              {slide.primary.label}
            </BrandLink>
            <BrandLink
              to={slide.secondary.to}
              variant="outline"
              className="bg-black/60 backdrop-blur-sm"
            >
              {slide.secondary.label}
            </BrandLink>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 z-10 w-full">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 lg:px-8">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.heading}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1}`}
              className="group py-3"
            >
              <span
                className={cn(
                  "block h-px w-12 transition-all duration-500 group-hover:bg-gold sm:w-16",
                  i === index ? "bg-gold" : "bg-foreground/30",
                )}
              />
            </button>
          ))}
          <span className="ml-2 text-[0.65rem] tracking-[0.3em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
