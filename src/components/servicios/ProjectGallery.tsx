import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, FileText } from "lucide-react";
import { useT } from "@/lib/i18n";
import type { ProjectSlide } from "@/lib/portfolio-data";

export function ProjectGallery({ slides }: { slides: ProjectSlide[] }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [ref, carousel] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });

  useEffect(() => {
    if (!carousel) return;
    const sync = () => setIndex(carousel.selectedScrollSnap());
    sync();
    carousel.on("select", sync);
    return () => {
      carousel.off("select", sync);
    };
  }, [carousel]);

  const current = slides[index];
  const caption = t(current.en, current.es);
  const pdf = current.pdf && t(current.pdf.en, current.pdf.es);
  const resource = pdf ?? t(current.link?.urlEn ?? current.link?.url, current.link?.url);
  const button =
    "grid size-11 shrink-0 place-items-center rounded-full border border-neutral-300 transition-colors hover:bg-neutral-100";
  return (
    <section
      aria-label={t("Project gallery", "Galería del proyecto")}
      aria-roledescription={t("carousel", "carrusel")}
      className="min-w-0"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") carousel?.scrollPrev();
          else carousel?.scrollNext();
        }
      }}
    >
      <div className="relative">
        <div ref={ref} className="overflow-hidden rounded-xl bg-neutral-100">
          <div className="flex [touch-action:pan-y_pinch-zoom]">
            {slides.map((slide, i) => (
              <div key={slide.src} className="min-w-0 flex-[0_0_100%]" aria-hidden={i !== index}>
                <img
                  src={slide.src}
                  width={1536}
                  height={1024}
                  alt={t(slide.en, slide.es)}
                  className="aspect-[3/2] w-full object-cover"
                  loading={i === 0 ? "eager" : "lazy"}
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
        <a
          className="on-dark absolute right-2 bottom-2 grid size-11 place-items-center rounded-full bg-neutral-950/75 text-white hover:bg-neutral-950"
          href={current.src}
          aria-label={t("Open full-size image", "Abrir imagen completa")}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Expand className="size-4" aria-hidden="true" />
        </a>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="mr-auto min-w-0" aria-live="polite" aria-atomic="true">
          <div className="flex min-h-6 flex-wrap items-center gap-x-3 text-xs">
            <span className="tabular-nums text-neutral-500">
              {index + 1} / {slides.length}
            </span>
            {resource && (
              <a
                className="relative inline-flex items-center gap-1 font-medium underline underline-offset-4 after:absolute after:-inset-y-2.5 after:inset-x-0"
                href={resource}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                {current.link ? (
                  <>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    {t(current.link.en, current.link.es)}
                  </>
                ) : (
                  <>
                    <FileText className="size-3.5" aria-hidden="true" />
                    {t("View sample PDF", "Ver PDF de ejemplo")}
                  </>
                )}
              </a>
            )}
          </div>
          <p className="text-sm font-medium">{caption}</p>
        </div>
        <button
          type="button"
          className={button}
          aria-label={t("Previous image", "Imagen anterior")}
          onClick={() => carousel?.scrollPrev()}
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          className={button}
          aria-label={t("Next image", "Imagen siguiente")}
          onClick={() => carousel?.scrollNext()}
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </section>
  );
}
