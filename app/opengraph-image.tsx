import { ImageResponse } from "next/og";
import { latoFonts } from "@/lib/og-fonts";

export const alt = "Ruby Kammer — Websites & content that turn visitors into customers.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "Lato",
          color: "#E2E8F0",
          backgroundColor: "#0F172A",
          backgroundImage: "radial-gradient(ellipse 90% 90% at 80% 0%, #1E293B 0%, #0F172A 65%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: "-0.02em" }}>Ruby Kammer</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 999,
              border: "1.5px solid rgba(52, 211, 153, 0.35)",
              backgroundColor: "rgba(52, 211, 153, 0.07)",
              color: "#94A3B8",
              fontSize: 20,
              fontWeight: 900,
              letterSpacing: "0.16em",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#34D399" }} />
            WEB · CONTENT · GROWTH — AI-FIRST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
          <div>Websites &amp; content that turn</div>
          <div style={{ color: "#F472B6" }}>visitors into customers.</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: "#94A3B8" }}>
          <div>Landing pages · CRO · Social &amp; email · Built with Claude Code</div>
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 999,
              backgroundColor: "#818CF8",
              color: "#0F172A",
              fontWeight: 900,
              fontSize: 24,
            }}
          >
            See my work
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await latoFonts() }
  );
}
