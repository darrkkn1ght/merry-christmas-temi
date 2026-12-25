import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0B1210",
          color: "#FAF6F0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 64,
          fontFamily: "Georgia, serif",
          border: "14px solid #DFC086",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.34em",
            textTransform: "uppercase",
            color: "#DFC086",
            fontFamily: "sans-serif",
          }}
        >
          DECEMBER 25
        </div>
        <div
          style={{
            marginTop: 22,
            fontSize: 108,
            fontStyle: "italic",
            lineHeight: 1.0,
            color: "#FAF6F0",
          }}
        >
          Merry Christmas, Temi
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 24,
            color: "#DFC086",
            fontFamily: "sans-serif",
            letterSpacing: "0.14em",
          }}
        >
          TAP THE RIBBON TO UNWRAP
        </div>
      </div>
    ),
    { ...size }
  );
}
