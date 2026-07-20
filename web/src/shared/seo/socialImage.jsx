/* eslint-disable @next/next/no-img-element -- ImageResponse renders its own image tree. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const socialImageSize = Object.freeze({
  width: 1200,
  height: 630,
});

const socialImageResponseOptions = Object.freeze({
  ...socialImageSize,
  headers: {
    "Cache-Control": "public, max-age=31536000, immutable",
  },
});

const catArtDataUrl = readFile(
  path.join(process.cwd(), "public", "logo.png"),
).then((image) => `data:image/png;base64,${image.toString("base64")}`);

function titleFontSize(title) {
  if (title.length > 38) {
    return 50;
  }

  if (title.length > 28) {
    return 56;
  }

  return 64;
}

export async function createSocialImage({
  title,
  eyebrow = "RANDOM GENERATOR",
}) {
  const imageSource = await catArtDataUrl;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#fff7ed",
        color: "#111827",
        fontFamily: "Arial, sans-serif",
        borderTop: "18px solid #f97316",
      }}
    >
      <div
        style={{
          width: 760,
          padding: "64px 46px 52px 72px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: "#c2410c",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          {siteConfig.name}
        </div>

        <div
          style={{
            marginTop: 64,
            display: "flex",
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 2,
            color: "#64748b",
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            marginTop: 14,
            display: "flex",
            maxWidth: 650,
            fontSize: titleFontSize(title),
            fontWeight: 800,
            lineHeight: 1.06,
          }}
        >
          {title}
        </div>

        <div
          style={{
            marginTop: "auto",
            display: "flex",
            fontSize: 22,
            color: "#475569",
          }}
        >
          randomeower.com
        </div>
      </div>

      <div
        style={{
          width: 440,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderLeft: "2px solid #fed7aa",
        }}
      >
        <img
          src={imageSource}
          width={350}
          height={350}
          style={{ objectFit: "contain" }}
          alt=""
        />
      </div>
    </div>,
    socialImageResponseOptions,
  );
}

export function createGeneratorSocialImage(generator) {
  return createSocialImage({ title: generator.title });
}

export function createSiteSocialImage() {
  return createSocialImage({
    title: "Your Random Adventure",
    eyebrow: "RANDOM IDEAS, PICKS, AND TOOLS",
  });
}
