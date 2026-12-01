import { HeroSection } from "@/components/sections/HeroSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { WorkflowSection } from "@/components/sections/WorkflowSection";
import { ContactSection } from "@/components/sections/ContactSection";
import {
  experienceTimeline,
  featuredProjects,
  profileConfig,
} from "@/content/portfolio-data";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Aryan Arora — Software Engineering",
    url: profileConfig.siteUrl,
    areaServed: "Worldwide",
    description:
      "Software engineering across cross-platform Flutter apps, Python FastAPI backends, React/Next.js web platforms, and AI-powered products.",
    founder: profileConfig.name,
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Featured Engineering Projects",
    itemListElement: featuredProjects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      description: project.summary,
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Professional Experience",
    itemListElement: experienceTimeline.map((experience, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${experience.company} — ${experience.role}`,
      description: experience.summary,
    })),
  },
];

export function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <CapabilitiesSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <WorkflowSection />
      <ContactSection />
    </>
  );
}
