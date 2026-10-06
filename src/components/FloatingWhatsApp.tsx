import { MessageCircle } from "lucide-react";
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
      className="fixed right-5 bottom-5 z-40 grid size-14 place-items-center rounded-[25px] border border-gold/60 bg-ink text-gold-light shadow-[var(--shadow-gold)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-gold hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:right-7 sm:bottom-7"
    >
      <MessageCircle className="size-6" strokeWidth={1.8} />
    </a>
  );
}