import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/ub-capture-logo.png.asset.json";
import { BrandLink } from "@/components/BrandButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { navLinks, site } from "@/lib/site";
import { cn, hostedAssetUrl } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700",
        scrolled || open
          ? "border-b border-border bg-background/92 backdrop-blur-xl"
          : "cinematic-theme bg-transparent",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src={hostedAssetUrl(logo.url)}
            alt={`${site.name} logo`}
            width={56}
            height={56}
            className="h-11 w-11 shrink-0 rounded-[5px] object-contain sm:h-14 sm:w-14"
          />
          <span className="min-w-0">
            <span className="block truncate font-[family-name:var(--font-display)] text-sm tracking-[0.18em] text-foreground uppercase sm:text-base">
              UB Capture
            </span>
            <span className="block text-[0.6rem] tracking-[0.34em] text-gold-contrast uppercase">
              {site.tagline}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              activeProps={{ className: "text-gold-contrast" }}
              inactiveProps={{ className: "text-foreground/75" }}
              className="relative text-[0.7rem] tracking-[0.22em] uppercase transition-colors duration-300 after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 hover:text-gold-contrast hover:after:origin-left hover:after:scale-x-100 focus-visible:text-gold-contrast"
            >
              {link.label}
            </Link>
          ))}
          <BrandLink to="/contact" size="sm">
            Book a Consultation
          </BrandLink>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 justify-self-end lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid size-10 place-items-center rounded-[25px] text-gold-contrast transition-colors hover:bg-accent"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-border/60 bg-background/95 transition-[max-height,opacity] duration-500 lg:hidden",
          open ? "max-h-[26rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col px-6 py-6">
          {navLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: link.to === "/" }}
              activeProps={{ className: "text-gold-contrast" }}
              inactiveProps={{ className: "text-foreground/80" }}
              style={{ transitionDelay: `${i * 40}ms` }}
              className="border-b border-border/50 py-4 text-xs tracking-[0.24em] uppercase transition-colors hover:text-gold-contrast focus-visible:text-gold-contrast"
            >
              {link.label}
            </Link>
          ))}
          <BrandLink to="/contact" className="mt-6 w-full" size="sm">
            Book a Consultation
          </BrandLink>
        </nav>
      </div>
    </header>
  );
}
