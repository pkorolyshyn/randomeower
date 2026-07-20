import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import {
  createFaqStructuredData,
  createGeneratorStructuredData,
  createSiteStructuredData,
} from "./structuredData";

describe("createSiteStructuredData", () => {
  const data = createSiteStructuredData();

  it("declares a WebSite and an Organization linked together", () => {
    const types = data["@graph"].map((node) => node["@type"]);
    expect(types).toEqual(["WebSite", "Organization"]);

    const [website, organization] = data["@graph"];
    expect(website.publisher["@id"]).toBe(organization["@id"]);
    expect(website.name).toBe(siteConfig.name);
    expect(organization.email).toBe(siteConfig.contactEmail);
    expect(organization.sameAs).toContain(siteConfig.repositoryUrl);
    expect(organization.contactPoint.email).toBe(siteConfig.contactEmail);
  });
});

describe("createFaqStructuredData", () => {
  it("maps plain-text FAQ items to Question and Answer nodes", () => {
    const data = createFaqStructuredData(
      [{ question: "What is it?", answer: "A test answer." }],
      { path: "/faq" },
    );

    expect(data["@type"]).toBe("FAQPage");
    expect(data.url).toBe(`${siteConfig.origin}/faq`);
    expect(data.mainEntity[0]).toEqual({
      "@type": "Question",
      name: "What is it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A test answer.",
      },
    });
  });
});

describe("createGeneratorStructuredData", () => {
  const generator = {
    title: "Random Thing Generator",
    description: "Generates things",
    path: "/random-thing",
    thumbnail: "/thumbnails/random-thing.webp",
    applicationCategory: "UtilitiesApplication",
    contentUpdated: "2026-07-08",
  };

  const faqItems = [
    { question: "How does it work?", answer: "It generates a thing." },
  ];
  const data = createGeneratorStructuredData(generator, faqItems);
  const [webPage, webApplication, breadcrumb] = data["@graph"];

  it("describes the page, the app, and the breadcrumb trail", () => {
    expect(webPage["@type"]).toBe("WebPage");
    expect(webApplication["@type"]).toBe("WebApplication");
    expect(breadcrumb["@type"]).toBe("BreadcrumbList");
  });

  it("links the page to the app and breadcrumb by id", () => {
    expect(webPage.about["@id"]).toBe(webApplication["@id"]);
    expect(webPage.breadcrumb["@id"]).toBe(breadcrumb["@id"]);
  });

  it("builds a two-level breadcrumb ending at the generator", () => {
    expect(breadcrumb.itemListElement).toHaveLength(2);
    expect(breadcrumb.itemListElement[0]).toMatchObject({
      position: 1,
      name: "Home",
    });
    expect(breadcrumb.itemListElement[1]).toMatchObject({
      position: 2,
      name: generator.title,
      item: `${siteConfig.origin}${generator.path}`,
    });
  });

  it("marks the application as free and categorized", () => {
    expect(webApplication.isAccessibleForFree).toBe(true);
    expect(webApplication.applicationCategory).toBe("UtilitiesApplication");
  });

  it("adds the content date and links a FAQPage into the graph", () => {
    const faqPage = data["@graph"].find((node) => node["@type"] === "FAQPage");

    expect(webPage.dateModified).toBe(generator.contentUpdated);
    expect(webPage.hasPart["@id"]).toBe(faqPage["@id"]);
    expect(faqPage.mainEntity[0].acceptedAnswer.text).toBe(faqItems[0].answer);
  });
});
