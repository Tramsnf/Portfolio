import { ImageResponse } from "next/og";

export const alt = "Smart Idima — Data Scientist & Full-Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 92px",
          background:
            "linear-gradient(135deg, #0a0c10 0%, #13161d 60%, #1b1f28 100%)",
          color: "#f5f2ea",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: "monospace",
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#a6adbb",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#3dd68c",
              }}
            />
            smartidima.com
          </div>
          <div
            style={{
              fontFamily: "monospace",
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#6b7180",
            }}
          >
            Bensenville, IL
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontStyle: "italic",
              fontSize: 132,
              letterSpacing: "-0.02em",
              lineHeight: 0.95,
            }}
          >
            <span>Smart Idima</span>
            <span style={{ color: "#ffb627" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 28,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#a6adbb",
            }}
          >
            Data Scientist · Full-Stack Engineer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 28,
            borderTop: "1px solid #262a33",
            fontFamily: "sans-serif",
            fontSize: 26,
            color: "#a6adbb",
          }}
        >
          <div style={{ display: "flex", maxWidth: 720 }}>
            Production ML and full-stack analytics for the power grid. Currently at Exelon (ComEd).
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "monospace",
              fontSize: 22,
              color: "#5b6cff",
            }}
          >
            ↗ smartidima.com
          </div>
        </div>
      </div>
    ),
    size,
  );
}
