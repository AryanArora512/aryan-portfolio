import { Smartphone, Database, Layout, Cpu, Cloud } from "lucide-react";
import { skillGroups } from "@/content/portfolio-data";

const groupIcons = {
  mobile: Smartphone,
  backend: Database,
  web: Layout,
  ai: Cpu,
  cloud: Cloud,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#242833] bg-[#0B0C0F] py-16 lg:py-24"
    >
      <div className="section-shell space-y-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#242833] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="section-eyebrow">03 / Technical Expertise</p>
            <h2 id="skills-heading" className="section-heading">
              Technology Stack &amp; Usage Context
            </h2>
          </div>
          <p className="section-copy max-w-md">
            Grouped by engineering domain — explaining what I build with each stack and how it is
            applied in real projects.
          </p>
        </div>

        {/* 5 Structured Category Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, idx) => {
            const Icon = groupIcons[group.id as keyof typeof groupIcons] || Cpu;
            // First 3 cards span 2 cols each on lg (3 across); last 2 cards span 3 cols each on lg (2 across)
            const colSpanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <article
                key={group.id}
                className={`editorial-card flex flex-col justify-between p-6 ${colSpanClass}`}
              >
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded border border-[#242833] bg-[#171A21] text-[#3B82F6]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#F3F4F6]">
                        {group.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#6B7280]">{group.index}</span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#9CA3AF]">{group.whatIBuild}</p>

                  <div>
                    <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                      Core Technologies
                    </p>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                      {group.items.map((item) => (
                        <li
                          key={item.name}
                          className="rounded border border-[#242833] bg-[#171A21] px-3 py-2"
                        >
                          <div className="font-mono text-xs font-medium text-[#F3F4F6]">
                            {item.name}
                          </div>
                          <div className="mt-0.5 text-[11px] leading-snug text-[#9CA3AF]">
                            {item.note}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-baseline justify-between gap-3 border-t border-[#242833] pt-3.5">
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                    Usage
                  </span>
                  <span className="text-right font-mono text-[11px] text-[#9CA3AF]">
                    {group.usageContext}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
