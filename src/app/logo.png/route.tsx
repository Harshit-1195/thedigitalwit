import { ImageResponse } from "next/og";

// A square PNG logo for structured data (Google prefers a raster logo of at least 112×112).
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D8232A" }}>
        <div style={{ display: "flex", color: "#ffffff", fontSize: 340, fontWeight: 900, fontFamily: "sans-serif", lineHeight: 1, marginTop: -30 }}>w</div>
      </div>
    ),
    { width: 512, height: 512 },
  );
}
