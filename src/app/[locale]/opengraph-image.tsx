import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const alt = `${site.name} — Frontend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0b1220 0%, #0e2a3a 55%, #083344 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "#22d3ee",
              color: "#082f49",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
              fontSize: 22,
            }}
          >
            AF
          </div>
          <div style={{ fontSize: 22, color: "#a5f3fc", letterSpacing: 2 }}>PORTFOLIO</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 34, color: "#22d3ee", fontWeight: 600 }}>Frontend Developer</div>
          <div style={{ fontSize: 26, color: "#cbd5e1", lineHeight: 1.4, maxWidth: 900 }}>
            React · Next.js · TypeScript · Tailwind CSS · APIs &amp; Integrations
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#94a3b8" }}>
          <span>Havana, Cuba</span>
          <span>github.com/alainfd82</span>
        </div>
      </div>
    ),
    size,
  );
}
