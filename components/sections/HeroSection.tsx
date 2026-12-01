"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Smartphone,
  Server,
  Database,
  User,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { profileConfig } from "@/content/portfolio-data";

export function HeroSection() {
  const reduced = useReducedMotion();

  const reveal = (delay = 0) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="border-b border-[#242833] bg-[#0B0C0F] py-12 sm:py-16 lg:py-20"
    >
      <div className="section-shell">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
            <div className="space-y-6">
              {/* Eyebrow */}
              <motion.div {...reveal(0)}>
                <div className="inline-flex max-w-full items-center gap-2 rounded border border-[#242833] bg-[#171A21] px-3 py-1.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#9CA3AF]">
                    Software Engineer · Flutter &amp; Full-Stack Developer · Jaipur, India
                  </span>
                </div>
              </motion.div>

              {/* Headline */}
              <motion.h1
                id="hero-heading"
                {...reveal(0.05)}
                className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#F3F4F6] sm:text-5xl lg:text-[54px]"
              >
                Building Digital Products,{" "}
                <span className="text-[#3B82F6]">From Mobile to Backend.</span>
              </motion.h1>

              {/* Intro Copy */}
              <motion.p
                {...reveal(0.1)}
                className="max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
              >
                I&apos;m <strong className="font-semibold text-[#F3F4F6]">Aryan Arora</strong>, a
                Software Engineer with <strong className="font-medium text-[#F3F4F6]">3 years of experience</strong>{" "}
                building cross-platform mobile applications, scalable backend systems, modern web
                applications and AI-powered products.
              </motion.p>

              {/* CTAs */}
              <motion.div
                {...reveal(0.15)}
                className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#3B82F6] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                  <a
                    href={profileConfig.resumePath}
                    download={profileConfig.resumeFileName}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded border border-[#242833] bg-[#12141A] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-[#F3F4F6] transition-colors hover:border-[#363C4D] hover:bg-[#171A21]"
                  >
                    <Download size={14} className="text-[#9CA3AF]" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded border border-transparent px-3 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#3B82F6] transition-colors hover:border-[#242833] hover:bg-[#12141A]"
                  >
                    <span>Let&apos;s Talk</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div
                {...reveal(0.2)}
                className="flex flex-wrap items-center gap-5 pt-2 font-mono text-xs text-[#9CA3AF]"
              >
                <a
                  href={profileConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3F4F6]"
                >
                  <GitHubIcon size={15} />
                  <span>GitHub</span>
                </a>
                <span className="text-[#242833]" aria-hidden="true">
                  /
                </span>
                <a
                  href={profileConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3F4F6]"
                >
                  <LinkedInIcon size={15} />
                  <span>LinkedIn</span>
                </a>
                <span className="text-[#242833]" aria-hidden="true">
                  /
                </span>
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F3F4F6]"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{profileConfig.email}</span>
                </a>
              </motion.div>
            </div>

            {/* Verified Summary Strip */}
            <motion.div
              {...reveal(0.24)}
              className="grid grid-cols-2 gap-5 border-t border-[#242833] pt-7 sm:grid-cols-4"
            >
              <div>
                <div className="font-display text-2xl font-bold text-[#F3F4F6]">3 Years</div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                  Experience
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#F3F4F6]">4 Apps</div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                  Shipped on Play Store
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#F3F4F6]">Full-Stack</div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                  Mobile · Web · AI
                </div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#F3F4F6]">Jaipur, IN</div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                  IST · UTC+5:30
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 5 Columns: Engineer Spec & Architecture Stack Card */}
          <motion.aside
            {...reveal(0.18)}
            aria-label="Engineer profile summary"
            className="flex flex-col overflow-hidden rounded-lg border border-[#242833] bg-[#12141A] lg:col-span-5"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between border-b border-[#242833] bg-[#171A21] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#3B82F6]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F3F4F6]">
                  Engineer_Summary // Profile
                </span>
              </div>
              <span className="rounded border border-[#22C55E]/25 bg-[#22C55E]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#22C55E]">
                Available
              </span>
            </div>

            {/* Portrait Placeholder Frame + Identity (Replace placeholder div with next/image when adding a real headshot) */}
            <div className="flex items-center gap-4 border-b border-[#242833] bg-[#12141A] p-5">
              <div
                className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-md border border-[#242833] bg-[#171A21] text-center"
                title="Portrait placeholder — replace with real headshot in public/portrait.jpg"
              >
                <User size={20} className="text-[#6B7280]" aria-hidden="true" />
                <span className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-[#6B7280]">
                  AA · Photo
                </span>
              </div>
              <div>
                <h2 className="font-display text-lg font-bold leading-snug text-[#F3F4F6]">
                  {profileConfig.name}
                </h2>
                <p className="font-mono text-xs text-[#3B82F6]">
                  Flutter &amp; Full-Stack Developer
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#9CA3AF]">
                  End-to-end mobile, API, web &amp; AI systems
                </p>
              </div>
            </div>

            {/* Metadata Rows */}
            <dl className="divide-y divide-[#242833] font-mono text-xs">
              <div className="grid grid-cols-3 gap-2 px-5 py-3">
                <dt className="uppercase tracking-wider text-[#6B7280]">Experience</dt>
                <dd className="col-span-2 font-medium text-[#F3F4F6]">
                  {profileConfig.experienceLabel}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-2 px-5 py-3">
                <dt className="uppercase tracking-wider text-[#6B7280]">Location</dt>
                <dd className="col-span-2 text-[#F3F4F6]">{profileConfig.location}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2 px-5 py-3">
                <dt className="uppercase tracking-wider text-[#6B7280]">Core Stack</dt>
                <dd className="col-span-2 text-[#9CA3AF]">
                  Flutter, Python, FastAPI, React, Next.js, PostgreSQL, OpenAI
                </dd>
              </div>
            </dl>

            {/* 3-Layer System Stack Schematic */}
            <div className="space-y-2.5 border-t border-[#242833] bg-[#0B0C0F] p-5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[#6B7280]">
                <span>PRODUCT_ARCHITECTURE_LAYERS</span>
                <span>REST / WS / P2P</span>
              </div>

              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2 rounded border border-[#242833] bg-[#171A21] p-2.5 text-[#F3F4F6]">
                  <span className="flex items-center gap-2 font-medium">
                    <Smartphone size={14} className="shrink-0 text-[#3B82F6]" aria-hidden="true" />
                    1. Client Surfaces
                  </span>
                  <span className="text-right text-[11px] text-[#9CA3AF]">
                    Flutter · React · Next.js
                  </span>
                </div>

                <div className="py-0.5 text-center text-[10px] text-[#6B7280]" aria-hidden="true">
                  ↓ HTTPS · JWT / RBAC · WebSockets
                </div>

                <div className="flex items-center justify-between gap-2 rounded border border-[#242833] bg-[#171A21] p-2.5 text-[#F3F4F6]">
                  <span className="flex items-center gap-2 font-medium">
                    <Server size={14} className="shrink-0 text-[#3B82F6]" aria-hidden="true" />
                    2. Backend &amp; Realtime
                  </span>
                  <span className="text-right text-[11px] text-[#9CA3AF]">
                    FastAPI · Python · Docker
                  </span>
                </div>

                <div className="py-0.5 text-center text-[10px] text-[#6B7280]" aria-hidden="true">
                  ↓ SQLAlchemy · Pydantic · Function Calling
                </div>

                <div className="flex items-center justify-between gap-2 rounded border border-[#242833] bg-[#171A21] p-2.5 text-[#F3F4F6]">
                  <span className="flex items-center gap-2 font-medium">
                    <Database size={14} className="shrink-0 text-[#3B82F6]" aria-hidden="true" />
                    3. Data &amp; AI Layer
                  </span>
                  <span className="text-right text-[11px] text-[#9CA3AF]">
                    PostgreSQL · OpenAI · R2
                  </span>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
