import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Lock, ShieldCheck, Layers } from "lucide-react";
import { getProjectBySlug, allProjects } from "@/content/projects";
import { featuredProjects, profileConfig } from "@/content/portfolio-data";
import { ProjectPreviewVisual } from "@/components/sections/ProjectPreviewVisual";
import { ArchitectureDiagramSvg } from "@/components/sections/ArchitectureSvg";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return allProjects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);
  if (!project) return {};

  return {
    title: `${project.title} | Case Study | Aryan Arora`,
    description: project.businessProblem,
    keywords: [...project.technologies, "Software Architecture", "Case Study"],
    openGraph: {
      title: `${project.title} | Case Study`,
      description: project.businessProblem,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.businessProblem,
    },
  };
}

export default async function ProjectCaseStudy({ params }: Props) {
  const resolvedParams = await params;
  const project = getProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const featuredMeta = featuredProjects.find((p) => p.slug === project.slug);
  const hasDiagram =
    project.architectureDiagramId &&
    ["fullstack", "realtime", "ai-pipeline"].includes(project.architectureDiagramId);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    applicationCategory: project.category,
    operatingSystem: "Any",
    description: project.businessProblem,
    author: {
      "@type": "Person",
      name: profileConfig.name,
      url: profileConfig.siteUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="bg-[#0B0C0F] pb-24 pt-10 sm:pt-14">
        <div className="section-shell space-y-12">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242833] pb-5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-[#242833] bg-[#171A21] px-2.5 py-0.5 uppercase text-[#D1D5DB]">
                {featuredMeta?.statusLabel || project.confidenceLevel}
              </span>
              <span className="rounded border border-[#242833] bg-[#12141A] px-2.5 py-0.5 text-[#9CA3AF]">
                {project.category}
              </span>
            </div>
          </div>

          {/* Case Study Header */}
          <header className="space-y-6">
            <p className="section-eyebrow">
              Engineering Case Study // {project.slug.toUpperCase()}
            </p>
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#F3F4F6] sm:text-5xl">
              {project.title}
            </h1>
            {featuredMeta?.subtitle ? (
              <p className="max-w-3xl text-lg text-[#9CA3AF]">{featuredMeta.subtitle}</p>
            ) : null}

            {(project.demo || project.github) ? (
              <div className="flex flex-wrap gap-3 pt-1">
                {project.demo ? (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded bg-[#3B82F6] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2563EB]"
                  >
                    <ExternalLink size={14} aria-hidden="true" />
                    <span>Live Deployment</span>
                  </a>
                ) : null}
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded border border-[#242833] bg-[#12141A] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F3F4F6] hover:border-[#363C4D]"
                  >
                    <span>Source Repository</span>
                  </a>
                ) : null}
              </div>
            ) : null}

            {/* Architecture / Visual Preview Frame */}
            <div className="grid grid-cols-1 gap-6 rounded-lg border border-[#242833] bg-[#12141A] p-5 sm:p-6 lg:grid-cols-12">
              <div className={hasDiagram ? "lg:col-span-5" : "lg:col-span-12"}>
                {featuredMeta ? (
                  <ProjectPreviewVisual type={featuredMeta.previewType} />
                ) : (
                  <div className="rounded border border-[#242833] bg-[#0B0C0F] p-5 font-mono text-xs text-[#9CA3AF]">
                    <div className="flex items-center gap-2 text-[#F3F4F6]">
                      <Layers size={15} className="text-[#3B82F6]" aria-hidden="true" />
                      <span>SYSTEM_OVERVIEW // {project.title}</span>
                    </div>
                    <p className="mt-3 leading-relaxed">{project.businessProblem}</p>
                  </div>
                )}
              </div>

              {hasDiagram && project.architectureDiagramId ? (
                <div className="lg:col-span-7">
                  <ArchitectureDiagramSvg diagramId={project.architectureDiagramId} />
                </div>
              ) : null}
            </div>
          </header>

          {/* 8:4 Editorial Deep-Dive */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Main 8 Columns */}
            <div className="space-y-12 lg:col-span-8">
              <section className="space-y-3 border-t border-[#242833] pt-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#3B82F6]">
                  01 / Problem Statement
                </p>
                <h2 className="font-display text-2xl font-bold text-[#F3F4F6]">
                  Business &amp; Product Context
                </h2>
                <p className="text-base leading-relaxed text-[#D1D5DB]">
                  {project.businessProblem}
                </p>
              </section>

              <section className="space-y-3 border-t border-[#242833] pt-8">
                <p className="font-mono text-xs uppercase tracking-widest text-[#3B82F6]">
                  02 / Technical Challenge
                </p>
                <h2 className="font-display text-2xl font-bold text-[#F3F4F6]">
                  Core Engineering Constraints
                </h2>
                <p className="text-base leading-relaxed text-[#D1D5DB]">
                  {project.technicalProblem}
                </p>
              </section>

              <section className="space-y-5 border-t border-[#242833] pt-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#3B82F6]">
                    03 / Architecture &amp; Decisions
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F4F6]">
                    Key Architectural Decisions
                  </h2>
                </div>

                <div className="space-y-4">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <div
                      key={decision.decision}
                      className="rounded-lg border border-[#242833] bg-[#12141A] p-6"
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono text-xs font-semibold text-[#3B82F6]">
                          0{idx + 1}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#F3F4F6]">
                          {decision.decision}
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                        {decision.rationale}
                      </p>

                      {decision.tradeoffs && decision.tradeoffs.length > 0 ? (
                        <div className="mt-4 border-t border-[#242833] pt-3">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                            Accepted Tradeoffs
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {decision.tradeoffs.map((tradeoff) => (
                              <li
                                key={tradeoff}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#D1D5DB]"
                              >
                                <span
                                  className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400"
                                  aria-hidden="true"
                                />
                                <span>{tradeoff}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-5 border-t border-[#242833] pt-8">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#3B82F6]">
                    04 / Reflection
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#F3F4F6]">
                    Lessons Learned
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.lessonsLearned.wentWell.length > 0 ? (
                    <div className="rounded-lg border border-[#242833] bg-[#12141A] p-5">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
                        What Worked Well
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {project.lessonsLearned.wentWell.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#D1D5DB]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {project.lessonsLearned.wouldChange.length > 0 ? (
                    <div className="rounded-lg border border-[#242833] bg-[#12141A] p-5">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-400">
                        What I Would Improve
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {project.lessonsLearned.wouldChange.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#D1D5DB]"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </section>
            </div>

            {/* Sticky Sidebar 4 Columns */}
            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-5">
                <div className="rounded-lg border border-[#242833] bg-[#12141A] p-6 space-y-6">
                  <div>
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                      Technology Stack
                    </h2>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.security ? (
                    <div className="border-t border-[#242833] pt-5">
                      <h2 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                        <ShieldCheck size={14} className="text-[#3B82F6]" aria-hidden="true" />
                        <span>Security</span>
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                        {project.security}
                      </p>
                    </div>
                  ) : null}

                  {project.performance ? (
                    <div className="border-t border-[#242833] pt-5">
                      <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                        Performance
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                        {project.performance}
                      </p>
                    </div>
                  ) : null}

                  {project.scalability ? (
                    <div className="border-t border-[#242833] pt-5">
                      <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                        Scalability
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                        {project.scalability}
                      </p>
                    </div>
                  ) : null}
                </div>

                {!project.github && !project.demo ? (
                  <div className="rounded-lg border border-[#242833] bg-[#12141A] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#D1D5DB]">
                      <Lock size={13} className="text-[#3B82F6]" aria-hidden="true" />
                      <span>Availability Notice</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                      Source code and live endpoints for client or proprietary deployments remain
                      private. Architectural breakdowns can be discussed directly in interviews or
                      technical reviews.
                    </p>
                  </div>
                ) : null}

                <div className="rounded-lg border border-[#242833] bg-[#171A21] p-5">
                  <h2 className="font-display text-base font-bold text-[#F3F4F6]">
                    Want to discuss this architecture?
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
                    Happy to walk through design tradeoffs, mobile performance, or backend structure.
                  </p>
                  <Link
                    href="/#contact"
                    className="mt-4 inline-flex w-full items-center justify-center rounded bg-[#3B82F6] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#2563EB]"
                  >
                    Let&apos;s Talk →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
