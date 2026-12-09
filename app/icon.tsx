import { ImageResponse } from "next/og";
import { latoFonts } from "@/lib/og-fonts";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// "RK" favicon, generated at build time.
export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          backgroundColor: "#0F172A",
          border: "3px solid #818CF8",
          color: "#E2E8F0",
          fontFamily: "Lato",
          fontWeight: 900,
          fontSize: 30,
          letterSpacing: "-0.04em",
        }}
      >
        RK
      </div>
    ),
    { ...size, fonts: await latoFonts() }
  );
}
