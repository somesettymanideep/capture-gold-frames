import { Camera } from "lucide-react";
import { useMemo, useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { gallery, type GalleryCategory, type GalleryItem } from "@/lib/site";
import { cn } from "@/lib/utils";

const filters: Array<GalleryCategory | "All"> = [
  "All",
  "Weddings",
  "Pre-Weddings",
  "Events",
  "Portraits",
];

export function PortfolioGallery({
  items = gallery,
  categories = filters,
  masonry = true,
  imageClassName = "rounded-[5px]",
}: {
  items?: GalleryItem[];
  categories?: Array<GalleryCategory | "All">;
  masonry?: boolean;
  imageClassName?: string;
}) {
  const [filter, setFilter] = useState<GalleryCategory | "All">("All");
  const [open, setOpen] = useState<number | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? items : items.filter((i) => i.category === filter)),
    [filter, items],
  );

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setFilter(category);
              setOpen(null);
            }}
            className={cn(
               "rounded-[25px] border px-5 py-2.5 text-[0.65rem] tracking-[0.22em] uppercase transition-all duration-500 focus-visible:border-gold focus-visible:text-gold-contrast",
              filter === category
                 ? "border-gold bg-gold/12 text-gold-contrast"
                 : "border-border text-muted-foreground hover:border-gold/60 hover:bg-accent hover:text-gold-contrast",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div
        className={cn(
          "mt-12 grid gap-4",
          masonry
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px]"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        )}
      >
        {visible.map((item, i) => (
          <Reveal
            key={item.src + item.category}
            kind="scale"
            delay={(i % 4) * 70}
            className={cn(
              masonry && item.tall && "lg:row-span-2",
              masonry && item.wide && "lg:col-span-2",
              masonry && !item.tall && !item.wide && "lg:row-span-1",
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open ${item.alt}`}
              className={cn(
                "group relative block h-full w-full overflow-hidden border border-border",
                imageClassName,
              )}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className={cn(
                  "w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110",
                  masonry ? "h-full min-h-[240px]" : "aspect-[4/5] h-full",
                )}
              />
               <span className="image-overlay absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
               <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="grid size-12 place-items-center border border-gold/60 text-gold">
                  <Camera className="size-5" strokeWidth={1.4} />
                </span>
                <span className="text-[0.62rem] tracking-[0.3em] text-gold-light uppercase">
                  {item.category}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {open !== null ? (
        <Lightbox
          items={visible}
          index={open}
          onClose={() => setOpen(null)}
          onNavigate={(next) => setOpen(((next % visible.length) + visible.length) % visible.length)}
        />
      ) : null}
    </div>
  );
}
