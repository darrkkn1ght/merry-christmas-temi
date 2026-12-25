import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1210",
          borderRadius: 8,
          border: "1px solid #DFC086",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#DFC086",
          fontSize: 17,
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
        }}
      >
        T
      </div>
    ),
    { ...size }
  );
}
