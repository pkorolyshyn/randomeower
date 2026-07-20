import { describe, expect, it } from "vitest";
import { siteConfig, socialImagePath } from "@/config/site";
import {
  createGeneratorMetadata,
  createInfoPageMetadata,
  createPageMetadata,
} from "./metadata";

describe("createPageMetadata", () => {
  const metadata = createPageMetadata({
    title: "Test Page",
    description: "A test page",
    path: "/test-page",
  });

  it("sets the canonical URL from the path", () => {
    expect(metadata.alternates.canonical).toBe(
      `${siteConfig.origin}/test-page`,
    );
  });

  it("fills Open Graph and Twitter cards consistently", () => {
    expect(metadata.openGraph).toMatchObject({
      title: "Test Page",
      description: "A test page",
      siteName: siteConfig.name,
      type: "website",
    });
    expect(metadata.openGraph.images[0].url).toBe(
      `${siteConfig.origin}${socialImagePath()}`,
    );
    expect(metadata.openGraph.images[0]).toMatchObject({
      width: 1200,
      height: 630,
    });
    expect(metadata.twitter.card).toBe("summary_large_image");
    expect(metadata.twitter.images).toEqual([
      `${siteConfig.origin}${socialImagePath()}`,
    ]);
  });

  it("defaults to an indexable robots policy", () => {
    expect(metadata.robots.index).toBe(true);
    expect(metadata.robots.follow).toBe(true);
  });

  it("omits keywords unless provided", () => {
    expect(metadata.keywords).toBeUndefined();
    expect(
      createPageMetadata({ title: "T", path: "/", keywords: "a, b" }).keywords,
    ).toBe("a, b");
  });

  it("accepts a custom robots policy", () => {
    const noIndex = createPageMetadata({
      title: "T",
      path: "/private",
      robots: { index: false, follow: false },
    });

    expect(noIndex.robots).toEqual({ index: false, follow: false });
  });

  it("keeps an absolute title object while using its text for social metadata", () => {
    const absoluteTitle = { absolute: "Exact Home Title" };
    const absoluteMetadata = createPageMetadata({
      title: absoluteTitle,
      path: "/",
    });

    expect(absoluteMetadata.title).toBe(absoluteTitle);
    expect(absoluteMetadata.openGraph.title).toBe("Exact Home Title");
    expect(absoluteMetadata.twitter.title).toBe("Exact Home Title");
  });
});

describe("createGeneratorMetadata", () => {
  it("uses the generator's centralized social image", () => {
    const metadata = createGeneratorMetadata({
      id: "thing",
      title: "Random Thing Generator",
      description: "Generates things",
      path: "/random-thing",
      thumbnail: "/thumbnails/random-thing.webp",
    });

    expect(metadata.title).toBe("Random Thing Generator");
    expect(metadata.alternates.canonical).toBe(
      `${siteConfig.origin}/random-thing`,
    );
    expect(metadata.openGraph.images[0]).toMatchObject({
      url: `${siteConfig.origin}${socialImagePath("thing")}`,
      width: 1200,
      height: 630,
    });
    expect(metadata.twitter.images).toEqual([
      `${siteConfig.origin}${socialImagePath("thing")}`,
    ]);
  });
});

describe("createInfoPageMetadata", () => {
  it("always uses the site's generated social image", () => {
    const metadata = createInfoPageMetadata({
      title: "About",
      description: "About page",
      path: "/about-us",
      image: "/ignored.png",
    });

    expect(metadata.openGraph.images[0].url).toBe(
      `${siteConfig.origin}${socialImagePath()}`,
    );
  });
});
