import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigationLinks, profileConfig } from "@/content/portfolio-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#242833] bg-[#0B0C0F] py-14">
      <div className="section-shell">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-display text-lg font-bold tracking-tight text-[#F3F4F6] hover:text-[#3B82F6]"
            >
              {profileConfig.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              Software Engineer building cross-platform Flutter applications, FastAPI backends,
              React/Next.js platforms, and AI-powered software products.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded border border-[#242833] bg-[#12141A] px-3 py-1.5 font-mono text-xs text-[#9CA3AF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
              <span>
                {profileConfig.location} · {profileConfig.timezone}
              </span>
            </div>
          </div>

          {/* Sections */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F3F4F6]">
              Sections
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navigationLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Deep-Dives */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F3F4F6]">
              Engineering
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  All Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/architecture"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Architecture Decisions (ADRs)
                </Link>
              </li>
              <li>
                <Link
                  href="/systems"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Reusable Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/writing"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Engineering Notes
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Full Background
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F3F4F6]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Email <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={profileConfig.resumePath}
                  download={profileConfig.resumeFileName}
                  className="inline-flex items-center gap-1 text-sm text-[#9CA3AF] transition-colors hover:text-[#F3F4F6]"
                >
                  Resume (PDF) <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#242833] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#6B7280]">
            © {currentYear} {profileConfig.name}. Built with Next.js &amp; TypeScript.
          </p>
          <p className="font-mono text-xs text-[#6B7280]">
            {profileConfig.shortLocation} · {profileConfig.availability}
          </p>
        </div>
      </div>
    </footer>
  );
}
