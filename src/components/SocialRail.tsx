import { Facebook, Instagram, Youtube } from "lucide-react";
import { site } from "@/lib/site";

const socials = [
  {
    name: "Instagram",
    href: site.socials.instagram,
    icon: Instagram,
    brandClass: "bg-[#E1306C]",
    brandStyle: {
      background:
        "linear-gradient(45deg, #FEDA75 0%, #FA7E1E 25%, #D62976 55%, #962FBF 80%, #4F5BD5 100%)",
    },
  },
  {
    name: "Facebook",
    href: site.socials.facebook,
    icon: Facebook,
    brandClass: "bg-[#1877F2]",
    brandStyle: undefined,
  },
  {
    name: "YouTube",
    href: site.socials.youtube,
    icon: Youtube,
    brandClass: "bg-[#FF0000]",
    brandStyle: undefined,
  },
];

export function SocialRail() {
  return (
    <div
      aria-label="Social media"
      className="fixed top-1/2 left-0 z-40 hidden -translate-y-1/2 flex-col items-start gap-2.5 md:flex"
    >
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`UB Capture Photography on ${social.name}`}
          className="group flex items-center overflow-hidden rounded-r-full pr-4 shadow-md transition-all duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span
            className={`grid size-10 shrink-0 place-items-center ${social.brandClass}`}
            style={social.brandStyle}
          >
            <social.icon className="size-5 text-white" strokeWidth={1.8} />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.65rem] font-medium tracking-[0.2em] text-white uppercase transition-all duration-300 ease-out group-hover:max-w-40 group-hover:pl-3">
            {social.name}
          </span>
        </a>
      ))}
    </div>
  );
}
