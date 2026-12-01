import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { experienceTimeline } from "@/content/portfolio-data";
import { education } from "@/components/portfolio/content";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[#242833] bg-[#0B0C0F] py-16 lg:py-24"
    >
      <div className="section-shell space-y-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#242833] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="section-eyebrow">05 / Professional Experience</p>
            <h2 id="experience-heading" className="section-heading">
              Career Timeline &amp; Ownership
            </h2>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <p className="section-copy max-w-md md:text-right">
              3 years building production mobile applications, full-stack systems, and client
              software.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#3B82F6] transition-colors hover:text-[#60A5FA]"
            >
              <span>Full Career &amp; Background</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:w-px before:bg-[#242833] md:before:left-[19px]">
          {experienceTimeline.map((item) => (
            <article key={item.id} className="relative pl-10 md:pl-14">
              {/* Marker */}
              <span
                className={`absolute left-[9px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border md:left-[13px] ${
                  item.current
                    ? "border-[#22C55E] bg-[#0B0C0F]"
                    : "border-[#363C4D] bg-[#12141A]"
                }`}
                aria-hidden="true"
              >
                {item.current ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                ) : null}
              </span>

              <div className="editorial-card p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-[#242833] pb-5 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-xl font-bold text-[#F3F4F6] sm:text-2xl">
                        {item.company}
                      </h3>
                      {item.current ? (
                        <span className="rounded border border-[#22C55E]/30 bg-[#22C55E]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#22C55E]">
                          Present Position
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#3B82F6] sm:text-sm">
                      {item.role}
                    </p>
                  </div>

                  <div className="text-left font-mono text-xs sm:text-right">
                    <div className="font-medium text-[#F3F4F6]">{item.period}</div>
                    <div className="mt-0.5 text-[#6B7280]">{item.location}</div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#9CA3AF]">{item.summary}</p>

                <ul className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#D1D5DB]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#242833] pt-4">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Education Compact Strip */}
        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-2">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="flex items-start justify-between gap-4 rounded-lg border border-[#242833] bg-[#12141A] p-5"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[#242833] bg-[#171A21] text-[#3B82F6]">
                  <GraduationCap size={16} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#F3F4F6]">
                    {edu.degree}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#9CA3AF]">{edu.institution}</p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] text-[#6B7280]">{edu.period}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
