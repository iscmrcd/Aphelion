import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";
import { ProjectGallery } from "./ProjectGallery";
import { Reveal } from "./Motion";

export function PortfolioSection({
  projectIds,
  showHeading = true,
  title,
  eyebrow,
  description,
}: {
  projectIds?: string[];
  showHeading?: boolean;
  title?: string;
  eyebrow?: string;
  description?: string;
}) {
  const t = useT();
  const projects = PORTFOLIO_PROJECTS.filter(
    (project) => !projectIds || projectIds.includes(project.id),
  );
  const featureFirst = projects.length >= 7 && projects.length % 3 === 1;
  const gridProjects = featureFirst ? projects.slice(1) : projects;
  return (
    <section
      id="proyectos"
      aria-label={t("Selected projects", "Proyectos seleccionados")}
      className="scroll-mt-24 border-t border-neutral-200 bg-white px-5 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {showHeading && (
          <Reveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="studio-eyebrow">{eyebrow ?? t("Real work", "Trabajo real")}</p>
              <h2 className="studio-heading mt-4">
                {title ?? t("Selected projects.", "Proyectos seleccionados.")}
              </h2>
              {description && (
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-500">
                  {description}
                </p>
              )}
            </div>
            <Link
              to="/trabajo"
              className="inline-flex w-fit items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-medium"
            >
              {t("Explore our work", "Conoce nuestro trabajo")}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
        {featureFirst && (
          <Reveal className="mb-8 md:mb-12">
            <ProjectCard project={projects[0]} featured />
          </Reveal>
        )}
        <div
          className={`grid gap-8 ${gridProjects.length >= 3 && gridProjects.length % 3 === 0 ? "md:grid-cols-2 lg:grid-cols-3" : gridProjects.length > 1 ? "md:grid-cols-2" : "max-w-3xl"}`}
        >
          {gridProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 90}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof PORTFOLIO_PROJECTS)[number];
  featured?: boolean;
}) {
  const t = useT();
  const brief = t(project.summaryEn, project.summary);
  const url = t(project.urlEn ?? project.url, project.url);
  const slides = project.slides;
  const hasGallery = !!slides?.length;
  return (
    <Dialog>
      <article
        className={
          featured
            ? "md:grid md:grid-cols-[1.55fr_1fr] md:items-center md:gap-8 lg:gap-14"
            : undefined
        }
      >
        <DialogTrigger asChild>
          <button
            type="button"
            className="group relative block aspect-[16/11] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 text-left"
            aria-label={t(`Explore ${project.name}`, `Conocer ${project.name}`)}
          >
            <img
              src={project.cover}
              alt={
                project.slides?.[0]
                  ? t(project.slides[0].en, project.slides[0].es)
                  : t(`${project.name} website`, `Sitio web de ${project.name}`)
              }
              loading="lazy"
              width={960}
              height={660}
              className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
            />
            <span
              className={`on-dark absolute top-2 left-2 md:top-3 md:left-3 max-w-[calc(100%-2.5rem)] rounded-full bg-neutral-950/75 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-white backdrop-blur-sm ${featured ? "md:hidden" : ""}`}
            >
              {t(project.typeEn, project.type)}
            </span>
            <span
              className={`on-dark absolute right-2 bottom-2 md:right-3 md:bottom-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-neutral-950/80 text-white backdrop-blur-sm transition group-hover:bg-neutral-950 ${featured ? "md:w-auto md:gap-2 md:px-4" : ""}`}
            >
              {featured && (
                <span className="hidden md:block text-sm">
                  {t("View case study", "Ver proyecto")}
                </span>
              )}
              <Plus aria-hidden="true" className="h-5 w-5" />
            </span>
          </button>
        </DialogTrigger>
        <div className={featured ? "md:pr-4" : undefined}>
          <div
            className={`mt-5 flex items-start justify-between gap-5 ${featured ? "md:mt-0" : ""}`}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-neutral-500">
                {project.location}
                {featured && (
                  <span className="hidden md:inline"> · {t(project.typeEn, project.type)}</span>
                )}
              </p>
              <h3
                className={`mt-2 text-xl font-medium tracking-tight sm:text-2xl ${featured ? "md:mt-5 md:text-4xl lg:text-5xl" : ""}`}
              >
                {project.name}
              </h3>
            </div>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`shrink-0 rounded-full border border-neutral-200 p-2.5 transition hover:border-neutral-950 ${featured ? "md:hidden" : ""}`}
                aria-label={t(`Visit ${project.name}`, `Visitar ${project.name}`)}
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
          <p
            className={`mt-3 max-w-lg text-sm leading-relaxed text-neutral-500 ${featured ? "md:mt-5 md:text-base md:leading-relaxed" : ""}`}
          >
            {brief}
          </p>
          {featured && url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 hidden items-center gap-2 border-b border-neutral-300 pb-1 text-sm font-medium transition-colors hover:border-neutral-950 md:inline-flex"
            >
              {t("Visit the website", "Visitar el sitio")}{" "}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
        </div>
      </article>
      <DialogContent
        closeLabel={t("Close", "Cerrar")}
        className={`z-[80] grid-cols-[minmax(0,1fr)] max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-2xl bg-white text-neutral-950 ${
          hasGallery
            ? "max-w-[clamp(32rem,calc(135dvh-15rem),56rem)] p-4 sm:p-6"
            : "max-w-4xl p-6 sm:p-9"
        }`}
      >
        <div className="pr-7">
          <p className="studio-eyebrow">
            {project.location} · {t(project.typeEn, project.type)}
          </p>
          <DialogTitle className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
            {project.name}
          </DialogTitle>
          <DialogDescription
            className={hasGallery ? "sr-only" : "mt-4 text-sm leading-relaxed text-neutral-600"}
          >
            {brief}
          </DialogDescription>
        </div>
        {hasGallery && <ProjectGallery slides={slides} />}
        <div className="grid gap-6 border-y border-neutral-200 py-6 sm:grid-cols-2">
          <div>
            <h4 className="studio-eyebrow">{t("The challenge", "El reto")}</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {t(project.diagnosisEn ?? project.diagnosis, project.diagnosis)}
            </p>
          </div>
          <div>
            <h4 className="studio-eyebrow">{t("The solution", "La solución")}</h4>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {t(project.solutionEn ?? project.solution, project.solution)}
            </p>
          </div>
        </div>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-medium text-white"
          >
            {t("Visit the website", "Visitar el sitio")}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        )}
        {project.photos && (
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {[project.cover, ...project.photos]
              .filter((src): src is string => Boolean(src))
              .map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={t(
                    `${project.name}, project view ${index + 1}`,
                    `${project.name}, vista del proyecto ${index + 1}`,
                  )}
                  loading="lazy"
                  className="h-auto w-full rounded-xl border border-neutral-200"
                />
              ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
