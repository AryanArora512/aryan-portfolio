import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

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
          backgroundColor: "#0B0C0F",
        }}
      >
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#F3F4F6",
            fontSize: 180,
            fontWeight: 700,
            border: "4px solid #242833",
            backgroundColor: "#12141A",
          }}
        >
          AA
        </div>
      </div>
    ),
    size
  );
}
