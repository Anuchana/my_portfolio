import { ImageResponse } from "next/og";
import { siteUrl } from "@/lib/site";

const host = siteUrl.replace(/^https?:\/\//, "");

export const alt =
  "Shavinda — Computer Science and Engineering undergraduate at the University of Moratuwa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "#e4dfd6",
          color: "#161614",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            fontWeight: 600,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#6b5b47",
          }}
        >
          <span
            style={{
              display: "block",
              width: 44,
              height: 2,
              background: "#6b5b47",
            }}
          />
          Portfolio
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 132,
              fontWeight: 600,
              lineHeight: 1,
              letterSpacing: "-0.05em",
            }}
          >
            Shavinda
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.35,
              color: "#55554f",
              maxWidth: 900,
            }}
          >
            Computer Science &amp; Engineering undergraduate at the University
            of Moratuwa.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #c4b7a4",
            paddingTop: 28,
            fontSize: 24,
            color: "#6b5b47",
          }}
        >
          <span>Projects · Experience · Education · Contact</span>
          <span>{host}</span>
        </div>
      </div>
    ),
    size,
  );
}
