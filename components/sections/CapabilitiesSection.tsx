import { Smartphone, Server, Globe, Sparkles } from "lucide-react";
import { capabilityAreas } from "@/content/portfolio-data";

const icons = {
  "01": Smartphone,
  "02": Server,
  "03": Globe,
  "04": Sparkles,
};

export function CapabilitiesSection() {
  return (
    <section
      id="about"
      aria-labelledby="capabilities-heading"
      className="border-b border-[#242833] bg-[#0B0C0F] py-16 lg:py-24"
    >
      <div className="section-shell space-y-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#242833] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="section-eyebrow">02 / What I Build</p>
            <h2 id="capabilities-heading" className="section-heading">
              End-to-End Product Engineering
            </h2>
          </div>
          <p className="section-copy max-w-md">
            From cross-platform mobile interfaces to backend data models and AI pipelines — I build
            complete software products, not isolated screens.
          </p>
        </div>

        {/* 2x2 Hairline-Bordered Grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#242833] bg-[#242833] md:grid-cols-2">
          {capabilityAreas.map((area) => {
            const Icon = icons[area.index as keyof typeof icons] || Smartphone;
            return (
              <article
                key={area.index}
                className="flex flex-col justify-between space-y-6 bg-[#12141A] p-6 transition-colors hover:bg-[#151820] sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                      {area.index} / {area.title}
                    </span>
                    <Icon size={18} className="text-[#6B7280]" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F3F4F6] sm:text-2xl">
                      {area.subtitle}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9CA3AF]">
                      {area.whatIBuild}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                      Problems Solved
                    </p>
                    <p className="rounded border border-[#242833] bg-[#171A21] p-3.5 text-xs leading-relaxed text-[#E5E7EB]">
                      {area.problemSolved}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                      Relevant Projects
                    </p>
                    <ul className="space-y-1 font-mono text-xs text-[#9CA3AF]">
                      {area.examples.map((example) => (
                        <li key={example} className="flex items-center gap-2">
                          <span
                            className="h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                            aria-hidden="true"
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[#242833] pt-4">
                  {area.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
