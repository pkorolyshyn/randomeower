import { absoluteUrl, siteConfig, siteSchemaIds } from "@/config/site";

export function createSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteSchemaIds.website,
        url: absoluteUrl("/"),
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": siteSchemaIds.organization },
        inLanguage: siteConfig.locale,
      },
      {
        "@type": "Organization",
        "@id": siteSchemaIds.organization,
        name: siteConfig.name,
        url: absoluteUrl("/"),
        email: siteConfig.contactEmail,
        sameAs: [siteConfig.repositoryUrl],
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(siteConfig.logoPath),
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: siteConfig.contactEmail,
          url: absoluteUrl("/contact-form"),
          availableLanguage: ["English"],
        },
      },
    ],
  };
}

function createFaqPageNode(faqItems, { id, url }) {
  return {
    "@type": "FAQPage",
    "@id": id,
    url,
    isPartOf: { "@id": siteSchemaIds.website },
    inLanguage: siteConfig.locale,
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function createFaqStructuredData(faqItems, { path = "/faq" } = {}) {
  const pageUrl = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    ...createFaqPageNode(faqItems, {
      id: `${pageUrl}#faq`,
      url: pageUrl,
    }),
  };
}

export function createGeneratorStructuredData(generator, faqItems = []) {
  const pageUrl = absoluteUrl(generator.path);
  const imageUrl = absoluteUrl(generator.thumbnail);
  const faqId = `${pageUrl}#faq`;

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: generator.title,
      description: generator.description,
      isPartOf: { "@id": siteSchemaIds.website },
      about: { "@id": `${pageUrl}#app` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      ...(faqItems.length ? { hasPart: { "@id": faqId } } : {}),
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: imageUrl,
      },
      ...(generator.contentUpdated
        ? { dateModified: generator.contentUpdated }
        : {}),
      inLanguage: siteConfig.locale,
    },
    {
      "@type": "WebApplication",
      "@id": `${pageUrl}#app`,
      name: `${siteConfig.name} ${generator.title}`,
      url: pageUrl,
      applicationCategory: generator.applicationCategory,
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      isAccessibleForFree: true,
      description: generator.description,
      publisher: { "@id": siteSchemaIds.organization },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: generator.title,
          item: pageUrl,
        },
      ],
    },
  ];

  if (faqItems.length) {
    graph.push(
      createFaqPageNode(faqItems, {
        id: faqId,
        url: pageUrl,
      }),
    );
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
