import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";
export const alt = "Samuel Oluokun — Product Designer & Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const photo = "data:image/jpeg;base64," + fs.readFileSync(path.join(process.cwd(), "public/samuel.jpg")).toString("base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#0c0d11", color: "#eef0f5", padding: 72, fontFamily: "serif", position: "relative" }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: 600, background: "#ff7a45", opacity: 0.35, filter: "blur(120px)", top: -250, right: -150, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 28, color: "#ff7a45", letterSpacing: 4, textTransform: "uppercase", fontFamily: "sans-serif" }}>Samuel Oluokun</div>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, marginTop: 24, display: "flex", flexDirection: "column" }}>
            <span>I design digital products,</span>
            <span style={{ color: "#fbbf24", fontStyle: "italic" }}>and I build them.</span>
          </div>
          <div style={{ fontSize: 28, color: "#9aa0ae", marginTop: 32, fontFamily: "sans-serif" }}>UI/UX · Web apps · Mobile apps · Ibadan, Nigeria</div>
        </div>
        <img src={photo} width={330} height={410} style={{ borderRadius: 28, objectFit: "cover", border: "6px solid #ff7a45", marginLeft: 48 }} />
      </div>
    ),
    size
  );
}
