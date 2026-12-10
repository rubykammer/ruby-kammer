import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

export const alt = "Second Take Studio — Websites and web apps, designed and built.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const iridescent = "linear-gradient(100deg, #f0abfc 0%, #c4b5fd 30%, #93c5fd 55%, #f9a8d4 78%, #fde68a 100%)";

// Social preview: the hero's rust brand card, with the wordmark and headline.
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
          padding: "56px 72px 64px",
          fontFamily: "Lato",
          color: "#FFFFFF",
          backgroundColor: "#9E5446",
          // soft iridescent glow, a nod to the glass ribbon
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 95% 110%, rgba(196,181,253,0.55) 0%, rgba(249,168,212,0.25) 45%, rgba(158,84,70,0) 75%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            alignSelf: "flex-start",
            padding: "10px 20px",
            borderRadius: 999,
            border: "1.5px solid rgba(255,255,255,0.45)",
            backgroundColor: "rgba(255,255,255,0.1)",
            fontSize: 18,
            fontWeight: 900,
            letterSpacing: "0.18em",
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: "#FFFFFF" }} />
          WEB DESIGN · DEVELOPMENT — AI-FIRST
        </div>

        <div style={{ display: "flex", alignItems: "flex-start", fontFamily: "Unbounded" }}>
          <div style={{ fontSize: 118, fontWeight: 700, letterSpacing: "-0.06em", lineHeight: 1, whiteSpace: "nowrap" }}>
            second take
          </div>
          <div
            style={{
              marginLeft: 18,
              marginTop: 4,
              padding: "4px 14px 8px",
              borderRadius: 999,
              border: "3px solid #FFFFFF",
              fontSize: 22,
              fontWeight: 500,
            }}
          >
            studio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            fontFamily: "Unbounded",
            fontWeight: 500,
            fontSize: 44,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
          }}
        >
          <span>Websites and web apps,&nbsp;</span>
          <span style={{ backgroundImage: iridescent, backgroundClip: "text", color: "transparent" }}>
            designed and built.
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
