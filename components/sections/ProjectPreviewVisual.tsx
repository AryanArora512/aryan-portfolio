import type { FeaturedProjectItem } from "@/content/portfolio-data";

export function ProjectPreviewVisual({
  type,
}: {
  type: FeaturedProjectItem["previewType"];
}) {
  if (type === "hrms") {
    return (
      <div className="rounded-md border border-[#242833] bg-[#0B0C0F] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-[#242833] pb-2.5 text-[11px] text-[#6B7280]">
          <span>SYSTEM_TOPOLOGY // HRMS</span>
          <span className="text-[#22C55E]">● Production</span>
        </div>

        <div className="mt-3 space-y-2">
          <div className="flex items-center justify-between rounded border border-[#242833] bg-[#171A21] px-3 py-2">
            <span className="text-[#F3F4F6]">01. React Admin + Flutter App</span>
            <span className="text-[11px] text-[#9CA3AF]">Web &amp; Offline Mobile</span>
          </div>
          <div className="text-center text-[10px] text-[#6B7280]" aria-hidden="true">
            ↓
          </div>
          <div className="flex items-center justify-between rounded border border-[#242833] bg-[#171A21] px-3 py-2">
            <span className="text-[#F3F4F6]">02. FastAPI + JWT / RBAC</span>
            <span className="text-[11px] text-[#3B82F6]">Route &amp; Query Guards</span>
          </div>
          <div className="text-center text-[10px] text-[#6B7280]" aria-hidden="true">
            ↓
          </div>
          <div className="flex items-center justify-between rounded border border-[#242833] bg-[#171A21] px-3 py-2">
            <span className="text-[#F3F4F6]">03. PostgreSQL + Docker Compose</span>
            <span className="text-[11px] text-[#9CA3AF]">Attendance · Leave · Payroll</span>
          </div>
        </div>
      </div>
    );
  }

  const previews: Record<
    Exclude<FeaturedProjectItem["previewType"], "hrms">,
    { header: string; tag: string; nodes: string[] }
  > = {
    ozrabas: {
      header: "AI_PIPELINE // OZRABAS",
      tag: "Function Calling + PDF",
      nodes: [
        "Next.js Portals (CRM · Client · Admin)",
        "FastAPI + OpenAI Schema + Pydantic",
        "PostgreSQL JSONB → Server PDF",
      ],
    },
    rapidus: {
      header: "P2P_SIGNAL // RAPIDUS",
      tag: "WebRTC + R2 Fallback",
      nodes: [
        "QR Room Join + Socket.IO Signaling",
        "WebRTC DataChannel + OPFS Disk Buffer",
        "8s ICE Timeout → Cloudflare R2 URL",
      ],
    },
    unclelau: {
      header: "MULTI_APP // UNCLELAU",
      tag: "3 Flutter Clients",
      nodes: [
        "Customer App · Booking & Live Chat",
        "Technician App · GPS Job Navigation",
        "Partner App · Operations & Reports",
      ],
    },
    spark: {
      header: "REALTIME_UX // SPARK",
      tag: "Flutter UI Performance",
      nodes: [
        "Adaptive Discovery & Gesture Deck",
        "Isolated Rebuild Subtrees",
        "Realtime Match & Chat Sync",
      ],
    },
    sulaimania: {
      header: "OFFLINE_MOBILE // SULAIMANIA",
      tag: "Audio + Localization",
      nodes: [
        "Prayer Times & Islamic Calendar",
        "Quran Reader + Offline Audio Cache",
        "Sensor Compass + Localized UX",
      ],
    },
    gymshark: {
      header: "COMMERCE_STATE // RIVERPOD",
      tag: "Modular Flutter",
      nodes: [
        "Product Catalogue & Variant Selector",
        "Riverpod Cart State Providers",
        "Multi-Step Checkout Validation",
      ],
    },
  };

  const spec = previews[type];

  return (
    <div className="rounded-md border border-[#242833] bg-[#0B0C0F] p-3.5 font-mono text-[11px]">
      <div className="flex items-center justify-between border-b border-[#242833] pb-2 text-[#6B7280]">
        <span>{spec.header}</span>
        <span className="text-[#3B82F6]">{spec.tag}</span>
      </div>
      <div className="mt-2.5 grid grid-cols-1 gap-1.5">
        {spec.nodes.map((node, i) => (
          <div
            key={node}
            className="flex items-center gap-2 rounded border border-[#242833]/80 bg-[#171A21] px-2.5 py-1.5 text-[#D1D5DB]"
          >
            <span className="text-[10px] text-[#6B7280]">0{i + 1}</span>
            <span className="truncate">{node}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
