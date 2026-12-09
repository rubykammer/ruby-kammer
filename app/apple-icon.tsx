import { ImageResponse } from "next/og";
import { latoFonts } from "@/lib/og-fonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iPhone/iPad (iOS adds its own rounded corners).
export default async function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0F172A",
          color: "#E2E8F0",
          fontFamily: "Lato",
          fontWeight: 900,
          fontSize: 84,
          letterSpacing: "-0.04em",
        }}
      >
        R<span style={{ color: "#818CF8" }}>K</span>
      </div>
    ),
    { ...size, fonts: await latoFonts() }
  );
}
