import { ImageResponse } from "next/og";

export const alt = "45° — Creative media and custom software, built under one roof";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview card used when the site is shared on LinkedIn, X, WhatsApp, etc. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #F3E5D5 0%, #F3E5D5 58%, #17181B 58%, #17181B 100%)",
          color: "#17181B",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-start", fontSize: 120, fontWeight: 800, letterSpacing: -6 }}>
          45
          <span style={{ fontSize: 48, color: "#B69553", marginTop: 8 }}>°</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
            Creative media &amp; custom software, built under one roof.
          </div>
          <div style={{ marginTop: 24, fontSize: 26, color: "#4A4A50" }}>
            Video editing · Brand films · Websites · Web apps · Business software
          </div>
        </div>
      </div>
    ),
    size
  );
}
