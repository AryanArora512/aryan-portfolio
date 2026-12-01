"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Lock, FolderGit2 } from "lucide-react";
import {
  featuredProjects,
  type ProjectCategory,
} from "@/content/portfolio-data";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";
import { cn } from "@/lib/utils";

const FILTERS: Array<{ label: string; value: "All" | ProjectCategory }> = [
  { label: "All", value: "All" },
  { label: "Mobile", value: "Mobile" },
  { label: "Full-Stack", value: "Full-Stack" },
  { label: "AI", value: "AI" },
  { label: "Realtime", value: "Realtime" },
];

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] = React.useState<"All" | ProjectCategory>("All");

  const visibleProjects = React.useMemo(() => {
    if (selectedFilter === "All") return featuredProjects;
    return featuredProjects.filter((project) =>
      project.categories.includes(selectedFilter)
    );
  }, [selectedFilter]);

  const featuredCard = visibleProjects.find((p) => p.featured);
  const gridCards = visibleProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#242833] bg-[#0B0C0F] py-16 lg:py-24"
    >
      <div className="section-shell space-y-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#242833] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="section-eyebrow">04 / Featured Projects</p>
            <h2 id="projects-heading" className="section-heading">
              Selected Systems &amp; Case Studies
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="section-copy max-w-md md:text-right">
              Production client platforms, mobile suites, AI workflows, and real-time systems.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3B82F6] transition-colors hover:text-[#60A5FA]"
            >
              <span>Browse Full Archive</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by domain"
        >
          {FILTERS.map((filter) => {
            const filterValue = filter.value;
            const count =
              filterValue === "All"
                ? featuredProjects.length
                : featuredProjects.filter((p) => p.categories.includes(filterValue)).length;
            const isActive = selectedFilter === filterValue;

            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedFilter(filter.value)}
                className={cn(
                  "min-h-[38px] rounded border px-3.5 py-1.5 font-mono text-xs transition-colors",
                  isActive
                    ? "border-[#3B82F6] bg-[#3B82F6]/15 font-semibold text-[#F3F4F6]"
                    : "border-[#242833] bg-[#12141A] text-[#9CA3AF] hover:border-[#363C4D] hover:text-[#F3F4F6]"
                )}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Featured Wide Card (Enterprise HRMS) */}
        {featuredCard ? (
          <article className="editorial-card overflow-hidden p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[#22C55E]/30 bg-[#22C55E]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#22C55E]">
                    {featuredCard.statusLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-[#242833] bg-[#171A21] px-2.5 py-0.5 font-mono text-[11px] text-[#9CA3AF]">
                    <Lock size={11} aria-hidden="true" />
                    {featuredCard.availabilityNote}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-[#F3F4F6] sm:text-3xl">
                    {featuredCard.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#3B82F6]">
                    {featuredCard.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
                    {featuredCard.summary}
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-2 text-xs text-[#D1D5DB] sm:grid-cols-2">
                  {featuredCard.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {featuredCard.stack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#242833] pt-4">
                  <Link
                    href={`/projects/${featuredCard.slug}`}
                    className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#3B82F6] transition-colors hover:text-[#60A5FA]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <span className="font-mono text-[11px] text-[#6B7280]">
                    {featuredCard.contribution}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ProjectPreviewVisual type={featuredCard.previewType} />
              </div>
            </div>
          </article>
        ) : null}

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {gridCards.map((project) => (
            <article
              key={project.slug}
              className="editorial-card flex flex-col justify-between p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={cn(
                      "rounded border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider",
                      project.statusLabel === "Personal Project"
                        ? "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-[#60A5FA]"
                        : "border-[#242833] bg-[#171A21] text-[#D1D5DB]"
                    )}
                  >
                    {project.statusLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#6B7280]">
                    {project.statusLabel === "Personal Project" ? (
                      <FolderGit2 size={12} aria-hidden="true" />
                    ) : (
                      <Lock size={12} aria-hidden="true" />
                    )}
                    {project.availabilityNote}
                  </span>
                </div>

                <ProjectPreviewVisual type={project.previewType} />

                <div>
                  <h3 className="font-display text-xl font-bold text-[#F3F4F6]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-[#3B82F6]">
                    {project.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                    {project.summary}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[#D1D5DB]">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#242833] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#3B82F6] transition-colors hover:text-[#60A5FA]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <span className="truncate font-mono text-[11px] text-[#6B7280]">
                    {project.categories.join(" · ")}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
