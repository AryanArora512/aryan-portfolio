import { Project } from "@/types/project";

export const sulaimania: Project = {
  slug: "sulaimania",
  title: "Sulaimania",
  confidenceLevel: "Client Work",
  category: "Flagship",
  businessProblem:
    "Users needed an everyday Islamic companion application that works reliably even in low-connectivity or offline environments — offering accurate prayer times, Quran reading and audio playback, Qibla compass tools, and multi-language localization.",
  technicalProblem:
    "Delivering instant offline access to large Quranic texts, audio recitations, and localized UI strings while accurately calculating location-based prayer schedules and compass bearings without draining device battery.",
  technologies: [
    "Flutter",
    "Dart",
    "Offline Support",
    "Audio Playback",
    "Localization",
    "SQLite",
    "Location Services",
  ],
  engineeringDecisions: [
    {
      decision: "Local-first storage for texts, bookmarks, and downloaded audio",
      rationale:
        "Stored prayer schedules, Quran chapters, bookmarks, and downloaded audio recitations locally so core features remain accessible without an internet connection.",
      tradeoffs: ["Requires careful local storage management and background download state handling."],
    },
    {
      decision: "Dedicated localization resource architecture",
      rationale:
        "Structured UI copy and religious terminology through Flutter localization resources to support seamless language switching across international audiences.",
      tradeoffs: ["Added maintenance overhead when adding new screens across all supported locales."],
    },
    {
      decision: "Sensor-backed Qibla compass & location services",
      rationale:
        "Combined device magnetometer/compass readings with user coordinates for accurate prayer time calculation and Qibla direction guidance.",
      tradeoffs: ["Required graceful fallback UI when location permissions or magnetometer sensors are unavailable."],
    },
  ],
  performance:
    "Smooth scrolling through long textual chapters and responsive audio controls with cached local playback.",
  security:
    "Minimal permission footprint requesting location strictly for prayer times and compass calibration.",
  scalability:
    "Modular audio download and localization setup makes adding additional reciters, languages, and content collections straightforward.",
  screenshots: {},
  lessonsLearned: {
    wentWell: [
      "Offline-first content caching ensured dependable daily usability regardless of network reliability.",
      "Audio saving and bookmarking worked cleanly together for repeat reading and listening sessions.",
    ],
    wouldChange: [
      "Introduce automated visual regression checks across localized layouts to catch text overflow early.",
    ],
    techDebt: ["Expand automated tests around prayer time edge cases across timezones."],
    future: ["Add customizable audio playback queues and deeper offline content sync controls."],
  },
  engineeringImpact: [
    "Delivered a localized, offline-friendly Flutter mobile application combining prayer times, Quran access, audio playback, and compass utilities.",
  ],
  lastUpdated: "2026-07-28",
};
