import { ImageResponse } from "next/og";
import { siteConfig } from "@/siteConfig";
import { profile } from "@/content/profile";

export const runtime = "edge";

/** 1200×630 Open Graph image: /api/og?title=... (non-Latin titles fall back to the site name). */
export function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("title") ?? siteConfig.name;
  const latin = /^[\x20-\x7E·–—’]*$/.test(raw);
  const title = (latin ? raw : siteConfig.name).slice(0, 90);

  // Deterministic constellation dots for the background.
  const dots = Array.from({ length: 70 }, (_, i) => ({
    x: 640 + ((i * 137) % 520),
    y: 40 + ((i * 89) % 550),
    r: 2 + (i % 4),
    warm: i % 9 === 0,
  }));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "linear-gradient(135deg, #070a12 0%, #0e1424 60%, #131b30 100%)",
        color: "#e6eaf2",
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      {dots.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: d.x,
            top: d.y,
            width: d.r * 2,
            height: d.r * 2,
            borderRadius: 999,
            background: d.warm ? "#fb923c" : "#22d3ee",
            opacity: 0.75,
          }}
        />
      ))}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          width: "100%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#22d3ee",
              color: "#04111a",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            AKD
          </div>
          <div style={{ fontSize: 30, color: "#94a3b8" }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 820 }}>
          <div
            style={{
              fontSize: title.length > 40 ? 60 : 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 28, color: "#22d3ee" }}>{profile.headline}</div>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
