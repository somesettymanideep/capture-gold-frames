import ctaBg from "@/assets/cta-bg.jpg";
import { BrandLink } from "@/components/BrandButton";
import { Reveal } from "@/components/Reveal";

export function CTASection() {
  return (
    <section className="cinematic-theme relative overflow-hidden">
      <img
        src={ctaBg}
        alt="Candlelit wedding venue glowing in the evening"
        width={1920}
        height={1088}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="image-overlay-strong absolute inset-0" />
      <div className="gold-animated-border absolute inset-x-0 top-0 h-px" />
      <div className="gold-animated-border absolute inset-x-0 bottom-0 h-px" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 py-28 text-center max-[1360px]:!pl-16 lg:py-36">
        <Reveal kind="up">
          <p className="label-eyebrow">Let's Begin</p>
        </Reveal>
        <Reveal kind="up" delay={90}>
          <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-5xl">
            Your Story. Our Lens.
          </h2>
        </Reveal>
        <Reveal kind="up" delay={160}>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Let's turn your special moments into photographs you'll treasure forever.
          </p>
        </Reveal>
        <Reveal kind="up" delay={230}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <BrandLink to="/contact">Book a Consultation</BrandLink>
            <BrandLink to="/portfolio" variant="outline">
              View Portfolio
            </BrandLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
