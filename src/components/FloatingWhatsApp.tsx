import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/lib/site";

const message =
  "Hello UB Capture Photography, I would like to know more about your photography services.";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with UB Capture Photography on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#1FB855] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
