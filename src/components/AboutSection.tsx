import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import aboutPoster from "@/assets/about-poster.webp.asset.json";
import { Reveal } from "@/components/Reveal";
import { hostedAssetUrl } from "@/lib/utils";

export function AboutSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal kind="left">
          <div className="relative">
            <div className="absolute -inset-3 border border-gold/35 sm:-inset-5" />
            <img
              src={hostedAssetUrl(aboutPoster.url)}
              alt="UB Capture Photography — Your Moments, Our Passion service poster"
              width={1024}
              height={1536}
              loading="lazy"
              decoding="async"
              className="relative h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal kind="right">
          <div>
            <p className="label-eyebrow">About UB Capture</p>
            <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-4xl md:text-[2.75rem]">
              We Don't Just Capture Photos. We Capture Stories.
            </h2>
            <div className="gold-hairline mt-7 max-w-[160px]" />
            <p className="mt-7 text-sm leading-relaxed text-muted-foreground sm:text-base">
              At UB Capture Photography, we believe every photograph has a story to tell. Our
              passion is transforming genuine emotions, meaningful moments, and beautiful
              experiences into timeless visual memories.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every assignment is approached with professional discipline and creative intent —
              considered light, deliberate composition, and a patient eye for the detail others
              overlook. From the first conversation to the final delivered frame, the craft stays
              in the foreground and you stay comfortable in front of the lens.
            </p>
            <Link
              to="/about"
               className="group mt-10 inline-flex items-center gap-3 text-[0.7rem] tracking-[0.24em] text-gold-contrast uppercase transition-colors hover:text-foreground focus-visible:text-foreground"
            >
              Discover Our Story
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
