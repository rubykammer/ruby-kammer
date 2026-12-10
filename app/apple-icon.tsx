import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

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
          backgroundColor: "#9E5446",
          color: "#FFFFFF",
          fontFamily: "Unbounded",
          fontWeight: 700,
          fontSize: 92,
          letterSpacing: "-0.08em",
          paddingBottom: 10,
        }}
      >
        st
      </div>
    ),
    { ...size, fonts: await ogFonts() }
  );
}
