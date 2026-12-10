import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// "st" (second take) favicon on rust, generated at build time.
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
          borderRadius: 16,
          backgroundColor: "#9E5446",
          color: "#FFFFFF",
          fontFamily: "Unbounded",
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: "-0.08em",
          paddingBottom: 4,
        }}
      >
        st
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
