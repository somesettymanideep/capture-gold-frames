import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal kind="up">
          <p className="label-eyebrow">{eyebrow}</p>
        </Reveal>
      ) : null}
      <Reveal kind="up" delay={80}>
        <h2 className="mt-4 text-3xl leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      <Reveal kind="up" delay={140}>
        <div
          className={cn(
            "gold-hairline mt-6 max-w-[140px]",
            align === "center" && "mx-auto",
          )}
        />
      </Reveal>
      {subtitle ? (
        <Reveal kind="up" delay={200}>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
