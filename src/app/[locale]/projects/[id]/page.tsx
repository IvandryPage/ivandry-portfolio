import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import type { Project } from "@/types/project.types";

type PageProps = {
  params: Promise<{ locale: string; id: string }>;
};

export function generateStaticParams() {
  const projects = [
    "lab-jif",
    "verdict",
    "chronicle-log",
    "pixelated-journal",
    "recrafted",
    "raivfy",
    "terahub",
    "nadi-bumi",
    "senapath",
    "mizanaa",
  ];

  return routing.locales.flatMap((locale) =>
    projects.map((id) => ({ locale, id })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) return {};

  const projectData = (await import(`@/contents/${locale}/projects.json`)).default;
  const project = projectData.projects.find((item: Project) => item.id === id);

  if (!project) return {};

  return {
    title: `${project.title} — Galang Ivandry`,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale, id } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const projectData = (await import(`@/contents/${locale}/projects.json`)).default;
  const project = projectData.projects.find((item: Project) => item.id === id) as Project | undefined;
  if (!project) notFound();

  const detail = project.details;
  const isId = locale === "id";
  const labels = isId
    ? {
        back: "Kembali ke Arsip Karya",
        overview: "Ringkasan",
        context: "Konteks dan Tujuan",
        contribution: "Kontribusi Saya",
        features: "Fitur Utama",
        implementation: "Implementasi Teknis",
        challenges: "Tantangan dan Keputusan",
        status: "Status",
        repository: "Repositori",
        visit: "Kunjungi Proyek",
      }
    : {
        back: "Back to Selected Works",
        overview: "Overview",
        context: "Context and Purpose",
        contribution: "My Contribution",
        features: "Key Features",
        implementation: "Technical Implementation",
        challenges: "Challenges and Decisions",
        status: "Status",
        repository: "Repository",
        visit: "Visit Project",
      };

  const sections = [
    { title: labels.context, content: detail?.context },
    { title: labels.contribution, content: detail?.contribution },
  ];

  return (
    <main className="min-h-screen bg-background px-6 pb-24 pt-32 md:px-12 lg:px-24">
      <article className="mx-auto max-w-5xl">
        <Link
          href={`/${locale}/#works`}
          className="mb-12 inline-flex text-[10px] font-bold uppercase tracking-[0.24em] text-foreground-muted transition-colors hover:text-brand focus-visible:text-brand"
        >
          ← {labels.back}
        </Link>

        <header className="border-b border-border pb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            {project.categories?.map((category) => (
              <span
                key={category}
                className="border border-border px-3 py-1.5 text-[9px] uppercase tracking-[0.16em] text-foreground-secondary"
              >
                {category}
              </span>
            ))}
            {project.status && (
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand">
                {project.status}
              </span>
            )}
          </div>
          <h1 className="text-5xl leading-none tracking-[-0.05em] md:text-7xl">{project.title}</h1>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-foreground-secondary">
            {project.subtitle}
          </p>
        </header>

        <div className="grid gap-14 pt-12 md:grid-cols-[180px_1fr]">
          <aside className="text-[10px] uppercase tracking-[0.18em] text-foreground-muted">
            <p>{labels.status}</p>
            <p className="mt-2 text-brand">{project.status || "—"}</p>
            <p className="mt-8">{isId ? "Teknologi" : "Technology"}</p>
            <div className="mt-3 space-y-2 text-[9px] normal-case tracking-normal text-foreground-secondary">
              {project.stack.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </aside>

          <div className="space-y-12">
            <section>
              <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-brand">{labels.overview}</h2>
              <p className="max-w-3xl text-base leading-8 text-foreground-secondary">{project.concept}</p>
            </section>

            {sections.map((section) =>
              section.content ? (
                <section key={section.title}>
                  <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-brand">{section.title}</h2>
                  <p className="max-w-3xl text-base leading-8 text-foreground-secondary">{section.content}</p>
                </section>
              ) : null,
            )}

            {detail?.features?.length ? (
              <section>
                <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-brand">{labels.features}</h2>
                <ul className="max-w-3xl space-y-3 text-base leading-7 text-foreground-secondary">
                  {detail.features.map((feature) => (
                    <li key={feature} className="border-l border-brand/40 pl-4">{feature}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {detail?.implementation?.length ? (
              <section>
                <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-brand">{labels.implementation}</h2>
                <ul className="max-w-3xl space-y-3 text-base leading-7 text-foreground-secondary">
                  {detail.implementation.map((item) => (
                    <li key={item} className="border-l border-border-strong pl-4">{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {detail?.challenges?.length ? (
              <section>
                <h2 className="mb-4 text-sm uppercase tracking-[0.2em] text-brand">{labels.challenges}</h2>
                <ul className="max-w-3xl space-y-3 text-base leading-7 text-foreground-secondary">
                  {detail.challenges.map((item) => (
                    <li key={item} className="border-l border-brand-secondary/40 pl-4">{item}</li>
                  ))}
                </ul>
              </section>
            ) : null}

            {(project.githubUrl || project.liveUrl) && (
              <section className="flex flex-wrap gap-3 border-t border-border pt-8">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-brand/40 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-brand hover:text-brand"
                  >
                    {labels.repository}
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-border px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground-secondary transition-colors hover:border-border-hover hover:text-brand"
                  >
                    {labels.visit}
                  </a>
                )}
              </section>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
