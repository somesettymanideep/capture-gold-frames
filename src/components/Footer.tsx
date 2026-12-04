import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import logo from "@/assets/ub-capture-logo.png.asset.json";
import { navLinks, services, site, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { hostedAssetUrl } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 max-[1360px]:!pl-16 lg:grid-cols-4 lg:px-8 lg:py-20">
        <div>
          <img
            src={hostedAssetUrl(logo.url)}
            alt={`${site.name} logo`}
            width={96}
            height={96}
            loading="lazy"
            className="h-20 w-20 rounded-[5px] object-contain"
          />
          <h3 className="mt-5 text-lg tracking-[0.14em] uppercase">UB Capture Photography</h3>
          <p className="label-eyebrow mt-2">{site.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            A photography studio devoted to authentic emotion and cinematic storytelling —
            weddings, celebrations and portraits made to last generations.
          </p>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.28em] text-gold-contrast uppercase">Quick Links</h3>
          <ul className="mt-6 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-gold-contrast focus-visible:text-gold-contrast"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.28em] text-gold-contrast uppercase">Services</h3>
          <ul className="mt-6 space-y-3">
            {services.slice(0, 5).map((service) => (
              <li key={service.key}>
                <Link
                  to="/services"
                  className="text-sm text-muted-foreground transition-colors hover:text-gold-contrast focus-visible:text-gold-contrast"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs tracking-[0.28em] text-gold-contrast uppercase">Contact</h3>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li>
               <a href={site.phoneHref} className="flex gap-3 transition-colors hover:text-gold-contrast">
                 <Phone className="mt-0.5 size-4 shrink-0 text-gold-contrast" />
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink("Hello UB Capture Photography, I would like to know more.")}
                target="_blank"
                rel="noreferrer"
                 className="flex gap-3 transition-colors hover:text-gold-contrast"
              >
                 <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-[#25D366]" />
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                 className="flex gap-3 transition-colors hover:text-gold-contrast"
              >
                 <Mail className="mt-0.5 size-4 shrink-0 text-gold-contrast" />
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
               <MapPin className="mt-0.5 size-4 shrink-0 text-gold-contrast" />
              {site.location}
            </li>
          </ul>

          <div className="mt-7 flex gap-3">
            {[
              { href: site.socials.instagram, Icon: Instagram, label: "Instagram", iconClass: undefined },
              { href: site.socials.facebook, Icon: Facebook, label: "Facebook", iconClass: undefined },
              { href: site.socials.youtube, Icon: Youtube, label: "YouTube", iconClass: undefined },
              {
                href: whatsappLink("Hello UB Capture Photography!"),
                Icon: WhatsAppIcon,
                iconClass: "text-[#25D366]",
                label: "WhatsApp",
              },
            ].map(({ href, Icon, label, iconClass }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                 className="grid size-10 place-items-center rounded-[25px] border border-border text-foreground/70 transition-all duration-500 hover:border-gold hover:bg-accent hover:text-gold-contrast focus-visible:text-gold-contrast"
              >
                <Icon className={`size-4 ${iconClass ?? ""}`} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border/60 px-5 py-6 text-center lg:px-8">
        <p className="text-xs tracking-[0.18em] text-muted-foreground/80 uppercase">
          © 2026 UB Capture Photography. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
