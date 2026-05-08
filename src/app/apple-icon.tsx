import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0c10",
          color: "#f5f2ea",
          fontFamily: "serif",
          fontSize: 110,
          fontStyle: "italic",
          letterSpacing: "-0.04em",
        }}
      >
        <span>S</span>
        <span style={{ color: "#ffb627" }}>.</span>
      </div>
    ),
    size,
  );
}
