import { ImageResponse } from "next/og";

export const alt = "GMFB — Great Marketing for Businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "80px", background: "#0b0b0f", color: "#f7f7f5", borderBottom: "20px solid #8700ff" }}>
      <div style={{ fontSize: 112, fontWeight: 800, color: "#a744ff" }}>GMFB.</div>
      <div style={{ fontSize: 60, marginTop: 24 }}>Great Marketing</div>
      <div style={{ fontSize: 60 }}>for Businesses.</div>
      <div style={{ fontSize: 26, marginTop: 36, color: "#bfbfc7" }}>Websites. Marketing. Business growth.</div>
    </div>, size,
  );
}
