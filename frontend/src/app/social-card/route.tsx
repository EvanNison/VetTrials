import { ImageResponse } from "next/og";
import { socialImage } from "@/lib/metadata";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      padding: 92,
      background: "#1B4D3E",
      color: "#fff",
    }}>
      <div style={{ fontSize: 104, fontWeight: 700 }}>VetTrials</div>
      <div style={{ fontSize: 40, marginTop: 16 }}>Veterinary clinical trials search</div>
    </div>,
    { width: socialImage.width, height: socialImage.height },
  );
}
