import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { CTASection } from "@/components/CTASection";
import { ConsultationSection } from "@/components/ConsultationSection";
import { HeroSlider } from "@/components/HeroSlider";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { ServicesGrid } from "@/components/ServicesGrid";
import { StatsSection } from "@/components/StatsSection";
import { Testimonials } from "@/components/Testimonials";
import { gallery } from "@/lib/site";

const TITLE = "UB Capture Photography | Professional Photography Services";
const DESCRIPTION =
  "UB Capture Photography captures authentic moments, emotions, weddings, events, portraits, and unforgettable stories through professional photography.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <HeroSlider />
      <AboutSection />
      <ServicesGrid />
      <StatsSection />

      <section className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          eyebrow="Featured Work"
          title="Frames That Speak"
          subtitle="A selection of recent weddings, celebrations and portraits from the studio archive."
        />
        <div className="mt-14">
          <PortfolioGallery items={gallery.slice(0, 8)} imageClassName="rounded-[5px]" />
        </div>
        <div className="mt-14 text-center">
          <Link
            to="/portfolio"
            className="group inline-flex items-center gap-3 text-[0.7rem] tracking-[0.24em] text-gold-contrast uppercase transition-colors hover:text-foreground focus-visible:text-foreground"
          >
            View Complete Portfolio
            <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </section>

      <Testimonials />
      <ConsultationSection />
      <CTASection />
    </>
  );
}
