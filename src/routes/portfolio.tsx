import { createFileRoute } from "@tanstack/react-router";
import bannerPalace from "@/assets/banner-palace-couple.jpg.asset.json";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { hostedAssetUrl } from "@/lib/utils";

const TITLE = "Photography Portfolio | UB Capture Photography";
const DESCRIPTION =
  "Browse the UB Capture Photography portfolio — weddings, pre-weddings, events, portraits, candid and cinematic photography.";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/portfolio" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Our Portfolio"
        crumb="Portfolio"
        subtitle="A collection of stories, emotions, and unforgettable moments."
        image={hostedAssetUrl(bannerPalace.url)}
        imageAlt="Couple in wedding finery before an illuminated palace at night"
      />

      <section className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
        <PortfolioGallery />
      </section>

      <CTASection />
    </>
  );
}
