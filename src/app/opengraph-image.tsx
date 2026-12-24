import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Oki Bilal Indratama | Backend & Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const badges = ["Laravel PHP", "Golang", "MQTT IoT", "PM · SA · QA"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "linear-gradient(135deg, #0a0a1a 0%, #0d0d2b 45%, #1a0a2e 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "8px",
            background:
              "linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)",
            display: "flex",
          }}
        />

        {/* Brand row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #3b82f6 0%, #9333ea 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              OB
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#f8fafc" }}>
                OkiBilal
              </div>
              <div style={{ fontSize: "14px", color: "#94a3b8" }}>
                Software Engineering Portfolio
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#6ee7b7",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            Available for Collaboration
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Oki Bilal Indratama
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#93c5fd",
            }}
          >
            Backend &amp; Full-Stack Developer
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#cbd5e1",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            End-to-end systems, REST APIs, IoT MQTT cross-division collaboration,
            payment gateways, and project delivery.
          </div>
        </div>

        {/* Badges + Domain footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {badges.map((badge) => (
              <div
                key={badge}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: "999px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#e2e8f0",
                }}
              >
                {badge}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: "#c084fc",
            }}
          >
            porto.indratama.xyz
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
