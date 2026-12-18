import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

export const alt = "Second Take Studio: websites for small businesses, by Ruby Rachel";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social preview: the wordmark on the rust glow, with one plain line underneath.
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 72px",
          fontFamily: "Lato",
          color: "#FFFFFF",
          backgroundColor: "#9E5446",
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 0% 0%, #7C3A31 0%, rgba(124,58,49,0) 70%), radial-gradient(ellipse 60% 55% at 100% 15%, #8A4A5C 0%, rgba(138,74,92,0) 70%)",
        }}
      >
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

        <div style={{ marginTop: 40, fontSize: 40, fontWeight: 400, lineHeight: 1.25 }}>
          Websites for small businesses, by Ruby Rachel
        </div>
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
