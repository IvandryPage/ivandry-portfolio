'use client'
import { motion, useScroll, useTransform, useInView, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import type { Project, ProjectCategory } from "@/types/project.types";
import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { projectCategoryLabel } from "@/lib/projectCategoryLabel";

function ProjectItem({ project, index }: { project: Project; index: number }) {
  const t = useTranslations('projects.interface'); // Ambil namespace interface
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45, damping: 25, restDelta: 0.001
  });

  const contentOpacity = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const contentY = useTransform(smoothProgress, [0, 0.15, 0.85, 1], [40, 0, 0, -40]);
  const imgScale = useTransform(smoothProgress, [1, 0.5, 1], [1.1, 1, 1.1]);
  const saturation = useTransform(smoothProgress, [0.2, 0.4, 0.6, 0.8], [0, 1, 1, 0]);
  const imgOpacity = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [0.2, 0.6, 0.6, 0.2]);
  const imageFilter = useTransform(saturation, (s) => `grayscale(${1 - s}) saturate(${s}) brightness(0.55)`);

  return (
    <section ref={ref} className="relative min-h-[85svh] md:h-[120vh] flex items-center py-24 md:py-0 overflow-hidden">
      {project.imageUrl && (
        <div className="absolute inset-0 w-full h-full z-0">
          <motion.div
            style={{
              scale: imgScale,
              filter: imageFilter,
              opacity: imgOpacity
            }}
            className="relative w-full h-full"
          >
            <Image
              src={project.imageUrl}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-background/30" />
            <div className="absolute inset-0 bg-linear-to-b from-background via-transparent to-background" />
          </motion.div>
        </div>
      )}

      <motion.div 
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24"
      >
        <div className="max-w-4xl space-y-6 md:space-y-8">
          <div className="flex items-center gap-4">
            <span className="text-[10px] tracking-[0.5em] font-bold text-brand uppercase">
              {t('projectIndexPrefix')} {String(index + 1).padStart(2, "0")}
            </span>
            <motion.div 
               initial={{ width: 0 }}
               animate={isInView ? { width: 48 } : { width: 0 }}
               className="h-px bg-brand/50" 
            />
          </div>

          <div className="space-y-4">
            <h2 className="text-[clamp(2.25rem,8vw,6.5rem)] leading-[0.92] tracking-[-0.05em] font-medium text-foreground">
              {project.title}
            </h2>
            <p className="text-lg md:text-2xl italic font-light text-foreground-secondary/90 leading-tight max-w-2xl">
              {project.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {project.categories?.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-border bg-background/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-foreground-secondary"
                >
                  {projectCategoryLabel(category, locale)}
                </span>
              ))}
              {project.status && (
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand">
                  {project.status}
                </span>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 pt-6 md:pt-10 border-t border-border/10">
            <div className="space-y-4">
               <h3 className="text-[9px] tracking-[0.2em] uppercase text-foreground-muted font-bold">{t('conceptLabel')}</h3>
               <p className="max-w-xl text-sm leading-7 md:leading-relaxed text-foreground-secondary">
                 {project.concept}
               </p>
            </div>
            
            <div className="flex flex-col justify-between gap-8">
              <div className="flex flex-wrap gap-4">
                <Link
                  href={`/${locale}/projects/${project.id}`}
                  className="group relative min-h-11 px-5 md:px-6 py-3 rounded-full border border-foreground/15 overflow-hidden flex items-center justify-center gap-3 transition-colors duration-200 hover:border-brand"
                >
                  <span className="text-[10px] uppercase tracking-widest font-bold text-foreground-secondary group-hover:text-brand transition-colors">
                    {locale === "id" ? "Lihat Detail" : "View Details"}
                  </span>
                </Link>
                {project.githubUrl && (
                  <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="group relative min-h-11 px-5 md:px-6 py-3 rounded-full border border-brand/40 overflow-hidden flex items-center justify-center gap-3 transition-colors duration-200">
                    <div className="absolute inset-0 bg-brand translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="relative z-10 text-[10px] uppercase tracking-widest font-bold group-hover:text-background transition-colors">
                      {t('actions.source')}
                    </span>
                  </Link>
                )}
                {project.liveUrl && (
                  <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="min-h-11 px-4 py-3 text-[10px] uppercase tracking-widest text-foreground-muted hover:text-foreground transition-colors duration-200">
                    {t('actions.releases')}
                  </Link>
                )}
              </div>

              <div className="text-[10px] tracking-[0.2em] uppercase text-foreground-muted font-serif">
                {Array.isArray(project.stack) ? project.stack.join(" • ") : project.stack}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function ProjectsSection() {
  const t = useTranslations('projects');
  const projectsData = t.raw('projects') as Project[];
  const locale = useLocale();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: locale === "id" ? "Semua" : "All" },
    { id: "Game Development", label: locale === "id" ? "Game" : "Game Development" },
    { id: "Mobile Development", label: locale === "id" ? "Aplikasi Mobile" : "Mobile Development" },
    { id: "Software Development", label: locale === "id" ? "Software" : "Software Development" },
    { id: "Web Development", label: locale === "id" ? "Web" : "Web Development" },
  ];

  const filteredProjects = activeCategory === "all"
    ? projectsData
    : projectsData.filter((project) =>
        project.categories?.includes(activeCategory as ProjectCategory),
      );

  return (
    <section className="relative bg-background">
      {/* SECTION LABEL */}
      <div className="sticky top-0 z-50 mix-blend-difference pointer-events-none">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-8 md:px-12 lg:px-24">
          <h2 className="text-[10px] tracking-[0.5em] font-medium text-foreground uppercase">{t('header.title')}</h2>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-foreground-muted font-serif tracking-tighter uppercase">{t('header.meta')}</span>
          </div>
        </div>
      </div>

      <div className="relative z-40 mx-auto max-w-7xl px-6 pb-8 md:px-12 lg:px-24">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label={locale === "id" ? "Filter kategori proyek" : "Filter project categories"}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`min-h-11 rounded-full border px-4 py-2.5 text-[9px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 ${
                activeCategory === category.id
                  ? "border-brand bg-brand text-brand-foreground"
                  : "border-border text-foreground-muted hover:border-border-hover hover:text-foreground"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION CONTENT */}
      <div className="relative">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project: Project, index: number) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))
        ) : (
          <div className="flex min-h-[40vh] items-center justify-center px-6 text-center">
            <p className="text-sm text-foreground-muted">
              {locale === "id"
                ? "Belum ada proyek dalam kategori ini."
                : "No projects are available in this category."}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}