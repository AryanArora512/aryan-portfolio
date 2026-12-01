import { Project } from "@/types/project";

export const sparkLove: Project = {
  slug: "spark-love",
  title: "Spark — Dating Application",
  confidenceLevel: "Client Work",
  category: "Flagship",
  businessProblem:
    "A client dating product needed a responsive, fluid Flutter mobile experience covering user onboarding, profile discovery, matching interactions, and real-time chat flows without frame drops.",
  technicalProblem:
    "Maintaining smooth UI/UX performance across gesture-heavy card discovery, high-resolution profile media, and real-time messaging updates on mid-range Android and iOS devices.",
  technologies: ["Flutter", "Dart", "Realtime", "UI/UX Performance", "State Management"],
  engineeringDecisions: [
    {
      decision: "Optimized widget rebuild boundaries in discovery and chat views",
      rationale:
        "Isolated swipe gesture state and live message list updates into focused widget subtrees to prevent full-screen rebuilds during animations and typing.",
      tradeoffs: ["Requires disciplined state separation between profile cards, match state, and chat threads."],
    },
    {
      decision: "Responsive cross-platform UI architecture",
      rationale:
        "Built adaptive layouts and consistent interaction transitions in Flutter so matching, profile inspection, and chat threads feel crisp across varied screen sizes.",
      tradeoffs: ["Custom gesture curves required fine-tuning across iOS and Android refresh rates."],
    },
    {
      decision: "Realtime matching & conversation state synchronization",
      rationale:
        "Synced match notifications and active chat messages smoothly with lifecycle-aware listener disposal to prevent memory leaks.",
      tradeoffs: ["Needed explicit reconnection and optimistic message state handling on flaky mobile networks."],
    },
  ],
  performance:
    "Tuned image caching, list virtualization, and animation controllers to keep card interactions and chat scrolling smooth.",
  security:
    "Protected user session tokens and enforced authenticated access across profile and messaging endpoints.",
  scalability:
    "Modular feature structure separates discovery, matching, profile, and chat modules for independent iteration.",
  screenshots: {},
  lessonsLearned: {
    wentWell: [
      "Careful widget isolation and asset caching noticeably improved perceived responsiveness across discovery and chat screens.",
    ],
    wouldChange: [
      "Set up automated frame-timing profiling early in CI for gesture-heavy screens.",
    ],
    techDebt: ["Further decouple media preloading heuristics from UI widgets."],
    future: ["Add richer media optimization and inline voice message support."],
  },
  engineeringImpact: [
    "Built responsive Flutter interfaces and realtime matching and chat flows with focused UI/UX performance optimization.",
  ],
  lastUpdated: "2026-07-28",
};
