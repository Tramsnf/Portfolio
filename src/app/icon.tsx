import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 38,
          fontStyle: "italic",
          letterSpacing: "-0.04em",
          borderRadius: 12,
        }}
      >
        <span>S</span>
        <span style={{ color: "#ffb627" }}>.</span>
      </div>
    ),
    size,
  );
}
