import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, serviceCatalogue } from "@/components/ServiceDetailPage";

export const Route = createFileRoute("/services/$serviceId")({
  head: ({ params }) => {
    const service = serviceCatalogue.find((item) => item.slug === params.serviceId) ?? serviceCatalogue[0];
    const serviceTitle = service?.title ?? "Wedding Photography";
    const title = `${serviceTitle} | UB Capture Photography`;
    const description = `${serviceTitle} by UB Capture Photography — timeless, story-led imagery crafted with emotion, elegance and cinematic detail.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: `/services/${params.serviceId}` }],
    };
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { serviceId } = Route.useParams();
  return <ServiceDetailPage serviceId={serviceId} />;
}
