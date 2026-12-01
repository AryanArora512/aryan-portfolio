import { architectureDiagrams, type ArchNode, type ArchEdge } from "@/components/portfolio/content";

function nodeColors(type: ArchNode["type"]) {
  const map: Record<ArchNode["type"], { stroke: string; fill: string }> = {
    client: { stroke: "#3B82F6", fill: "rgba(59, 130, 246, 0.10)" },
    server: { stroke: "#60A5FA", fill: "rgba(96, 165, 250, 0.08)" },
    db: { stroke: "#22C55E", fill: "rgba(34, 197, 94, 0.09)" },
    service: { stroke: "#9CA3AF", fill: "rgba(156, 163, 175, 0.08)" },
    cloud: { stroke: "#F59E0B", fill: "rgba(245, 158, 11, 0.08)" },
    ai: { stroke: "#A78BFA", fill: "rgba(167, 139, 250, 0.09)" },
  };
  return map[type];
}

export function ArchitectureDiagramSvg({ diagramId }: { diagramId: string }) {
  const diagram = architectureDiagrams.find((d) => d.id === diagramId);
  if (!diagram) return null;

  const COL_W = 210;
  const ROW_H = 128;
  const NODE_W = 176;
  const NODE_H = 72;
  const PAD_X = 16;
  const PAD_Y = 20;

  const cols = Math.max(...diagram.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...diagram.nodes.map((n) => n.row)) + 1;

  const svgW = cols * COL_W + PAD_X * 2;
  const svgH = rows * ROW_H + PAD_Y * 2;

  const nodeCenter = (node: ArchNode) => ({
    cx: PAD_X + node.col * COL_W + NODE_W / 2,
    cy: PAD_Y + node.row * ROW_H + NODE_H / 2,
  });

  const nodeById = (id: string) => diagram.nodes.find((n) => n.id === id);

  return (
    <div className="overflow-x-auto rounded-md border border-[#242833] bg-[#0B0C0F] p-4">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#6B7280]">
        <span>{diagram.title}</span>
        <span>ARCHITECTURE_DIAGRAM</span>
      </div>
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        width={svgW}
        height={svgH}
        role="img"
        aria-label={diagram.title}
        className="max-w-full"
      >
        <desc>{diagram.description}</desc>
        <defs>
          <marker id="case-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#4B5563" />
          </marker>
        </defs>

        {diagram.edges.map((edge: ArchEdge) => {
          const fromNode = nodeById(edge.from);
          const toNode = nodeById(edge.to);
          if (!fromNode || !toNode) return null;
          const { cx: x1, cy: y1 } = nodeCenter(fromNode);
          const { cx: x2, cy: y2 } = nodeCenter(toNode);
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          return (
            <g key={`${edge.from}-${edge.to}`}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#363C4D"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                markerEnd="url(#case-arrow)"
              />
              {edge.label ? (
                <text
                  x={midX}
                  y={midY - 6}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#9CA3AF"
                  fontFamily="monospace"
                >
                  {edge.label}
                </text>
              ) : null}
            </g>
          );
        })}

        {diagram.nodes.map((node: ArchNode) => {
          const x = PAD_X + node.col * COL_W;
          const y = PAD_Y + node.row * ROW_H;
          const colors = nodeColors(node.type);

          return (
            <g key={node.id}>
              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx="6"
                fill="#12141A"
              />
              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                rx="6"
                stroke={colors.stroke}
                strokeWidth="1.25"
                fill={colors.fill}
              />
              <text
                x={x + NODE_W / 2}
                y={y + 29}
                textAnchor="middle"
                fontSize="12"
                fontWeight="600"
                fontFamily="system-ui, sans-serif"
                fill="#F3F4F6"
              >
                {node.label}
              </text>
              <text
                x={x + NODE_W / 2}
                y={y + 47}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="monospace"
                fill="#9CA3AF"
              >
                {node.sublabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
