import { Project } from "@/types/project";

export const uncleLau: Project = {
  slug: "unclelau",
  title: "UncleLau — Multi-App Service Platform",
  confidenceLevel: "Client Work",
  category: "Flagship",
  businessProblem:
    "An on-demand service business required a coordinated three-app mobile ecosystem — Customer, Technician, and Partner applications — to handle service bookings, live communication, job dispatch, and field navigation.",
  technicalProblem:
    "Synchronizing real-time booking statuses, GPS-based job navigation, and two-way chat across three distinct user roles while keeping each Flutter app fast and maintainable.",
  technologies: ["Flutter", "Dart", "Firebase", "WebSockets", "Google Maps", "REST APIs"],
  engineeringDecisions: [
    {
      decision: "Three role-tailored Flutter applications",
      rationale:
        "Separated Customer, Technician, and Partner workflows into dedicated applications so each user group gets a focused interface without unrelated role bloat.",
      tradeoffs: ["Requires coordinated versioning and shared API contracts across three apps."],
    },
    {
      decision: "Real-time chat with Firebase and WebSockets",
      rationale:
        "Combined low-latency socket events with Firebase messaging/notifications so customers and technicians stay updated on job progress and messages.",
      tradeoffs: ["Required careful subscription cleanup on widget disposal to prevent memory leaks."],
    },
    {
      decision: "Google Maps integration for technician navigation",
      rationale:
        "Embedded live map views, route guidance, and location updates directly inside the Technician application to streamline on-site arrivals.",
      tradeoffs: ["Needed mindful location polling intervals to balance accuracy with device battery life."],
    },
  ],
  performance:
    "Diagnosed and eliminated StreamController leaks and tuned map marker updates for stable long-running field sessions.",
  security:
    "Role-scoped authentication ensures customers, technicians, and partners only access bookings and data belonging to their scope.",
  scalability:
    "Modular service layer across bookings, chat, and location updates supports adding new service categories cleanly.",
  screenshots: {},
  lessonsLearned: {
    wentWell: [
      "Dedicated apps for each role kept UX clear and reduced onboarding friction for field technicians and partners.",
    ],
    wouldChange: [
      "Extract shared UI primitives and domain models into an internal Dart package earlier.",
    ],
    techDebt: ["Some validation and formatting utilities were initially duplicated across apps."],
    future: ["Expand partner analytics and automated technician dispatch tooling."],
  },
  engineeringImpact: [
    "Delivered the Customer, Technician, and Partner Flutter suite with appointment booking, real-time chat, and GPS-based job navigation.",
  ],
  lastUpdated: "2026-07-31",
};
