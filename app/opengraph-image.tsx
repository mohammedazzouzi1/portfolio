import { ImageResponse } from "next/og";
export const alt =
  "Mohammed Azzouzi — Full Stack · Cybersecurity · AI & Automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        background: "#121619",
        color: "#f3f2ed",
        display: "flex",
        flexDirection: "column",
        padding: "70px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
        }}
      >
        <span>ma.</span>
        <span style={{ color: "#8dd5e6" }}>PFE · Février 2027</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 70, letterSpacing: "-3px" }}>
          Mohammed Azzouzi
        </span>
        <span style={{ fontSize: 32, color: "#8dd5e6", marginTop: 20 }}>
          Software. Security. Automation.
        </span>
      </div>
      <div style={{ fontSize: 23, display: "flex" }}>
        Full Stack · Cybersécurité · IA &amp; Automatisation
      </div>
    </div>,
    size,
  );
}
