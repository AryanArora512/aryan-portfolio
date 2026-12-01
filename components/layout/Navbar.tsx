"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { navigationLinks, profileConfig } from "@/content/portfolio-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState<string>("home");
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      if (!isHome) return;

      const sections = navigationLinks
        .map((item) => document.getElementById(item.id))
        .filter((el): el is HTMLElement => el !== null);

      const scrollMarker = window.scrollY + 120;
      let current = "home";
      for (const section of sections) {
        if (section.offsetTop <= scrollMarker) {
          current = section.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  React.useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    if (isHome) {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(id);
      }
      setIsOpen(false);
    }
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-200",
        scrolled
          ? "border-[#242833] bg-[#0B0C0F]/95 backdrop-blur-sm"
          : "border-[#242833]/80 bg-[#0B0C0F]/90 backdrop-blur-sm"
      )}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        {/* Brand & Availability */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-display text-base font-bold tracking-tight text-[#F3F4F6] transition-colors hover:text-[#3B82F6]"
          >
            {profileConfig.name}
          </Link>
          <span className="hidden items-center gap-1.5 rounded border border-[#242833] bg-[#171A21] px-2 py-0.5 sm:inline-flex">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
              Available
            </span>
          </span>
        </div>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {navigationLinks.map((link) => {
            const isActive = isHome
              ? activeSection === link.id
              : link.id === "projects" && pathname.startsWith("/projects");

            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                className={cn(
                  "relative py-1 font-mono text-xs uppercase tracking-wider transition-colors",
                  isActive
                    ? "font-medium text-[#F3F4F6]"
                    : "text-[#9CA3AF] hover:text-[#F3F4F6]"
                )}
              >
                {link.label}
                {isActive ? (
                  <span
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-[#3B82F6]"
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={profileConfig.resumePath}
            download={profileConfig.resumeFileName}
            className="inline-flex h-9 items-center gap-1.5 rounded border border-[#242833] bg-[#12141A] px-3.5 font-mono text-xs uppercase tracking-wider text-[#D1D5DB] transition-colors hover:border-[#363C4D] hover:text-[#F3F4F6]"
          >
            <Download size={14} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
          <Link
            href="/#contact"
            onClick={(e) => handleNavClick(e, "contact")}
            className="inline-flex h-9 items-center gap-1.5 rounded bg-[#3B82F6] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#2563EB]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile & Tablet Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={profileConfig.resumePath}
            download={profileConfig.resumeFileName}
            className="inline-flex h-9 items-center gap-1 rounded border border-[#242833] bg-[#12141A] px-2.5 font-mono text-[11px] uppercase tracking-wider text-[#D1D5DB] md:hidden"
          >
            <Download size={13} aria-hidden="true" />
            <span>Resume</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#242833] bg-[#12141A] text-[#F3F4F6] transition-colors hover:border-[#363C4D]"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {isOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#242833] bg-[#0B0C0F] px-4 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#242833]/60">
            {navigationLinks.map((link) => {
              const isActive = isHome
                ? activeSection === link.id
                : link.id === "projects" && pathname.startsWith("/projects");
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between py-3 font-mono text-xs uppercase tracking-wider transition-colors",
                    isActive ? "font-semibold text-[#3B82F6]" : "text-[#D1D5DB] hover:text-white"
                  )}
                >
                  <span>{link.label}</span>
                  <span className="text-[#6B7280]" aria-hidden="true">
                    →
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#242833] pt-4">
            <a
              href={profileConfig.resumePath}
              download={profileConfig.resumeFileName}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded border border-[#242833] bg-[#12141A] px-3 font-mono text-xs uppercase tracking-wider text-[#F3F4F6]"
            >
              <Download size={14} aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded bg-[#3B82F6] px-3 font-mono text-xs font-semibold uppercase tracking-wider text-white"
            >
              <span>Let&apos;s Talk</span>
            </Link>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#242833] pt-4 font-mono text-xs text-[#9CA3AF]">
            <a
              href={profileConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <GitHubIcon size={14} />
              GitHub
            </a>
            <a
              href={profileConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <LinkedInIcon size={14} />
              LinkedIn
            </a>
            <a
              href={`mailto:${profileConfig.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Mail size={14} aria-hidden="true" />
              Email
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
