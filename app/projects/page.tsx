import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Lock, FolderGit2 } from "lucide-react";
import { allProjects } from "@/content/projects";
import { featuredProjects } from "@/content/portfolio-data";
import { ProjectPreviewVisual } from "@/components/sections/ProjectPreviewVisual";

export const metadata: Metadata = {
  title: "Projects & Case Studies | Aryan Arora",
  description:
    "Engineering case studies covering Flutter mobile apps, FastAPI backends, React/Next.js platforms, realtime P2P systems, and AI workflows.",
};

export default function ProjectsIndexPage() {
  const flagships = allProjects.filter((p) => p.category === "Flagship");
  const otherModules = allProjects.filter((p) => p.category !== "Flagship");
  const previewMap = new Map(featuredProjects.map((p) => [p.slug, p]));

  return (
    <div className="bg-[#0B0C0F] pb-24 pt-12 sm:pt-16">
      <div className="section-shell space-y-14">
        {/* Header */}
        <header className="space-y-4 border-b border-[#242833] pb-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
          <p className="section-eyebrow">Projects Archive</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#F3F4F6] sm:text-5xl">
            Engineering Case Studies
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#9CA3AF]">
            Detailed breakdowns of production client platforms, mobile ecosystems, real-time
            networking tools, and AI product architectures.
          </p>
        </header>

        {/* Featured 7 Case Studies */}
        <section aria-labelledby="featured-archive-heading" className="space-y-6">
          <h2
            id="featured-archive-heading"
            className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]"
          >
            01 / Featured Systems &amp; Client Products
          </h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {flagships.map((project) => {
              const meta = previewMap.get(project.slug);
              return (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="editorial-card group flex flex-col justify-between p-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-[#242833] bg-[#171A21] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#D1D5DB]">
                        {meta?.statusLabel || project.confidenceLevel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6B7280]">
                        {meta?.statusLabel === "Personal Project" ? (
                          <FolderGit2 size={12} aria-hidden="true" />
                        ) : (
                          <Lock size={12} aria-hidden="true" />
                        )}
                        {meta?.availabilityNote || project.confidenceLevel}
                      </span>
                    </div>

                    {meta ? <ProjectPreviewVisual type={meta.previewType} /> : null}

                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F3F4F6] transition-colors group-hover:text-[#3B82F6]">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9CA3AF]">
                        {project.businessProblem}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-[#242833] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span key={tech} className="tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between font-mono text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                      <span>Read Case Study</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Additional Production Modules */}
        {otherModules.length > 0 ? (
          <section aria-labelledby="additional-archive-heading" className="space-y-6">
            <h2
              id="additional-archive-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-[#9CA3AF]"
            >
              02 / Production Components &amp; Modules
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {otherModules.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="editorial-card group flex flex-col justify-between p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded border border-[#242833] bg-[#171A21] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                        {project.confidenceLevel}
                      </span>
                      <ArrowRight
                        size={15}
                        className="text-[#6B7280] transition-transform group-hover:translate-x-1 group-hover:text-[#3B82F6]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F3F4F6] transition-colors group-hover:text-[#3B82F6]">
                      {project.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-[#9CA3AF]">
                      {project.businessProblem}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#242833] pt-4">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <span key={tech} className="tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
