import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Paths start at the app that is being built.
const fonts = join(process.cwd(), "../site/src/app/fonts");
const [regular, bold, star] = await Promise.all([
  readFile(join(fonts, "Lexend-Regular.ttf")),
  readFile(join(fonts, "Lexend-Bold.ttf")),
  readFile(join(process.cwd(), "../site/public/icon-dark.svg"), "base64"),
]);

export const socialCardSize = { width: 1200, height: 630 };

export function createSocialCard(title: string, siteUrl: string) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px 90px",
        background: "hsl(255 10% 5%)",
        color: "hsl(210 40% 95%)",
        fontFamily: "Lexend",
        fontSize: 36,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/svg+xml;base64,${star}`}
          alt=""
          width={72}
          height={72}
        />
        melikechan
      </div>

      <div
        style={{
          display: "flex",
          fontSize: title.length > 28 ? 68 : 104,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.15,
        }}
      >
        {title}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            height: 6,
            borderRadius: 3,
            background:
              "linear-gradient(90deg, hsl(264 88% 60%), hsl(316 85% 35%))",
          }}
        />
        <div style={{ display: "flex", color: "hsl(265 10% 70%)" }}>
          {new URL(siteUrl).host}
        </div>
      </div>
    </div>,
    {
      ...socialCardSize,
      fonts: [
        { name: "Lexend", data: regular, weight: 400 },
        { name: "Lexend", data: bold, weight: 700 },
      ],
    },
  );
}
