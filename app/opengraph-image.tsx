import { ImageResponse } from "next/og";
import { profile } from "../content";

export const alt = `${profile.name} — ${profile.seoTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          padding: 72,
          background: "#f6f6f9",
          color: "#17151d",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#17151d",
              color: "#f6f6f9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ fontSize: 28, color: "#625f6e" }}>{profile.location}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{profile.name}</div>
          <div style={{ fontSize: 44, marginTop: 20, color: "#512bd4", fontWeight: 600 }}>{profile.seoTitle}</div>
          <div style={{ fontSize: 28, marginTop: 24, color: "#625f6e" }}>
            5+ years · APIs, microservices and generative AI
          </div>
        </div>
      </div>
    ),
    size,
  );
}
