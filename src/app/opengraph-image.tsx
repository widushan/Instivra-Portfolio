import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt =
  "Instivra — Smarter Class & Education Institute Management System";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  let logoSrc: string | null = null;
  try {
    const logoBuffer = await readFile(
      path.join(process.cwd(), "public/images/footer-logo.png")
    );
    logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;
  } catch {
    logoSrc = null;
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0F2A24 0%, #134237 58%, #1A7F5C 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row: Brand Logo & Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt="Instivra"
              width={250}
              height={141}
              style={{
                objectFit: "contain",
                marginLeft: "-26px",
                marginTop: "-28px",
                marginBottom: "-28px",
              }}
            />
          ) : (
            <div style={{ fontSize: 42, fontWeight: 800, color: "#FFFFFF" }}>
              Instivra
            </div>
          )}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(31, 191, 132, 0.2)",
              border: "1px solid rgba(110, 218, 169, 0.45)",
              color: "#A6E9CB",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Smart Institute Management
          </div>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Smarter Management.</span>
            <span style={{ color: "#6EDAA9" }}>
              Stronger Classes. Brighter Minds.
            </span>
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#D0F4E4",
              lineHeight: 1.4,
              fontWeight: 400,
            }}
          >
            Automate class schedules, track student fees with zero revenue
            leakage, and enable distraction-free academic messaging.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", gap: "16px" }}>
            {["Admin Portal", "Teacher Workspace", "Student Portal"].map(
              (label) => (
                <div
                  key={label}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "12px",
                    background: "rgba(255,255,255,0.1)",
                    color: "#FFFFFF",
                    fontSize: 18,
                    fontWeight: 600,
                  }}
                >
                  {label}
                </div>
              )
            )}
          </div>
          <div style={{ fontSize: 20, color: "#A6E9CB", fontWeight: 600 }}>
            instivra.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
