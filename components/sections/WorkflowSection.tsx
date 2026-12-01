import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { workflowSteps } from "@/content/portfolio-data";

export function WorkflowSection() {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="border-b border-[#242833] bg-[#0B0C0F] py-16 lg:py-24"
    >
      <div className="section-shell space-y-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#242833] pb-6 md:flex-row md:items-end">
          <div className="space-y-2">
            <p className="section-eyebrow">06 / How I Work</p>
            <h2 id="workflow-heading" className="section-heading">
              Complete Product Development Lifecycle
            </h2>
          </div>
          <p className="section-copy max-w-md">
            I work across the full engineering lifecycle — from clarifying requirements and data
            boundaries to shipping and maintaining production software.
          </p>
        </div>

        {/* 6-Step Grid (1 col mobile, 2 cols tablet, 3 or 6 cols desktop) */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#242833] bg-[#242833] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {workflowSteps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between bg-[#12141A] p-5 transition-colors hover:bg-[#171A21]"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-[#3B82F6]">
                  {item.step}.
                </div>
                <h3 className="mt-2 font-display text-base font-bold text-[#F3F4F6]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Link Strip to Architecture & Reusable Systems */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Link
            href="/architecture"
            className="editorial-card group flex items-center justify-between p-5"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6]">
                Architecture Decision Records
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#F3F4F6]">
                Why FastAPI, WebRTC DataChannels, Hive vs SQLite &amp; Function Calling
              </p>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-[#6B7280] transition-transform group-hover:translate-x-1 group-hover:text-[#3B82F6]"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/systems"
            className="editorial-card group flex items-center justify-between p-5"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#3B82F6]">
                Reusable Engineering Systems
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#F3F4F6]">
                Auth Layers, Flutter Chat Frameworks &amp; Structured AI Pipelines
              </p>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-[#6B7280] transition-transform group-hover:translate-x-1 group-hover:text-[#3B82F6]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
