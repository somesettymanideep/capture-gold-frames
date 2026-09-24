import { Link } from "@tanstack/react-router";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

export const brandButton = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[25px] text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-all duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        gold: "bg-gold-gradient text-primary-foreground hover:shadow-[var(--shadow-gold)] hover:brightness-110",
        outline:
          "border border-gold/60 text-gold-contrast cinematic-theme:text-gold-light hover:border-gold hover:bg-gold/10 hover:text-gold-contrast cinematic-theme:hover:text-gold-light",
        ghost: "text-foreground/80 hover:bg-accent hover:text-gold-contrast",
      },
      size: {
        md: "px-7 py-3.5",
        sm: "px-5 py-2.5",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

type Variants = VariantProps<typeof brandButton>;

export function BrandLink({
  to,
  children,
  className,
  variant,
  size,
}: Variants & { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn(brandButton({ variant, size }), className)}>
      {children}
    </Link>
  );
}

export function BrandAnchor({
  className,
  variant,
  size,
  ...props
}: Variants & ComponentProps<"a">) {
  return <a className={cn(brandButton({ variant, size }), className)} {...props} />;
}

export function BrandButton({
  className,
  variant,
  size,
  ...props
}: Variants & ComponentProps<"button">) {
  return <button className={cn(brandButton({ variant, size }), className)} {...props} />;
}
