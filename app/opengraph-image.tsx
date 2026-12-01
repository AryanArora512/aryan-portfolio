import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0B0C0F",
          color: "#F3F4F6",
          padding: "56px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            borderRadius: 12,
            border: "1px solid #242833",
            backgroundColor: "#12141A",
            padding: "48px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  fontWeight: 700,
                  backgroundColor: "#171A21",
                  border: "1px solid #242833",
                  color: "#3B82F6",
                }}
              >
                AA
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#F3F4F6" }}>
                  Aryan Arora
                </div>
                <div style={{ fontSize: 18, color: "#9CA3AF" }}>
                  Software Engineer · Flutter &amp; Full-Stack Developer
                </div>
              </div>
            </div>
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 6,
                fontSize: 16,
                color: "#22C55E",
                border: "1px solid rgba(34, 197, 94, 0.3)",
                backgroundColor: "rgba(34, 197, 94, 0.1)",
              }}
            >
              Jaipur, India · 3 Years Experience
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 960 }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 60,
                lineHeight: 1.08,
                fontWeight: 700,
                color: "#F3F4F6",
              }}
            >
              <span>Building Digital Products,</span>
              <span style={{ color: "#3B82F6" }}>From Mobile to Backend.</span>
            </div>
            <div style={{ fontSize: 24, lineHeight: 1.45, color: "#9CA3AF" }}>
              Cross-platform Flutter applications, Python FastAPI backends, React/Next.js web
              platforms, and AI-powered software systems.
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {["Flutter", "Python & FastAPI", "React & Next.js", "PostgreSQL", "OpenAI"].map(
              (item) => (
                <div
                  key={item}
                  style={{
                    padding: "10px 16px",
                    borderRadius: 6,
                    fontSize: 18,
                    backgroundColor: "#171A21",
                    border: "1px solid #242833",
                    color: "#D1D5DB",
                  }}
                >
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>
    ),
    size
  );
}
