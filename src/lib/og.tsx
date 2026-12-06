import { ImageResponse } from "next/og";
import { site } from "./site.config";

export const ogSize = { width: 1200, height: 630 };

export function renderOg({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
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
          background: "#08090a",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(45,212,191,0.22), transparent 45%), radial-gradient(rgba(236,239,238,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "100% 100%, 28px 28px",
          color: "#ecefee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              border: "2px solid #2c3335",
              background: "#121516",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, fontWeight: 600 }}>{site.name}</span>
            <span style={{ fontSize: 22, color: "#a3aead" }}>{site.jobTitle}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontSize: 24, color: "#2dd4bf", textTransform: "uppercase", letterSpacing: 3 }}>{eyebrow}</span>
          <span style={{ fontSize: title.length > 48 ? 58 : 70, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            {title}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a3aead" }}>
          <span>{footer ?? site.locationLine}</span>
          <span>{site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
