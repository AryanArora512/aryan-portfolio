import { Project } from "@/types/project";

export const gymsharkEcommerce: Project = {
  slug: "gymshark-ecommerce",
  title: "Gymshark-inspired E-commerce App",
  confidenceLevel: "Personal Product",
  category: "Flagship",
  businessProblem:
    "Fitness apparel storefronts require fast browsing across product variants, instant cart updates, and predictable multi-step checkout state without UI stutter.",
  technicalProblem:
    "Structuring scalable Flutter state management for product catalogue filtering, variant/size selection, cart synchronization, and checkout validation using Riverpod.",
  technologies: ["Flutter", "Dart", "Riverpod", "State Management"],
  engineeringDecisions: [
    {
      decision: "Riverpod for reactive state architecture",
      rationale:
        "Used Riverpod providers to cleanly separate catalogue state, selected product variants, cart totals, and checkout step state with compile-time safety and zero BuildContext coupling.",
      tradeoffs: ["Requires clear provider scoping conventions as feature modules grow."],
    },
    {
      decision: "Feature-first modular UI structure",
      rationale:
        "Organized catalogue, product detail, cart drawer, and checkout flow into isolated modules with reusable design tokens and responsive layouts.",
      tradeoffs: ["Slightly more upfront boilerplate compared to quick monolithic screens."],
    },
  ],
  performance:
    "Fine-grained Riverpod selectors ensure only affected cart badges and price summaries rebuild when quantities change.",
  security:
    "Structured client-side input validation and clean separation between UI state and checkout payload models.",
  scalability:
    "Provider-driven repository pattern allows swapping mock/local product feeds for live REST or GraphQL APIs without rewriting UI widgets.",
  screenshots: {},
  lessonsLearned: {
    wentWell: [
      "Riverpod made derived state like cart subtotals, item counts, and variant availability straightforward to test and reason about.",
    ],
    wouldChange: [
      "Add persistent local cart hydration and full backend payment webhook integration in the next iteration.",
    ],
    techDebt: ["Expand unit tests covering edge cases in coupon and variant stock state."],
    future: ["Connect to a FastAPI/PostgreSQL catalogue backend with real checkout sessions."],
  },
  engineeringImpact: [
    "Built a scalable Flutter e-commerce architecture showcasing product catalogue browsing, cart state, and checkout flows powered by Riverpod.",
  ],
  lastUpdated: "2026-08-15",
};
