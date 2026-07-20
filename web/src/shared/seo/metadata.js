import { absoluteUrl, siteConfig, socialImagePath } from "@/config/site";

const defaultRobots = Object.freeze({
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
});

export function createPageMetadata({
  title,
  description,
  path,
  image = socialImagePath(),
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
  keywords,
  robots = defaultRobots,
}) {
  const resolvedTitle =
    typeof title === "string" ? title : title?.absolute || title?.default;
  const pageUrl = absoluteUrl(path);
  const imageUrl = image ? absoluteUrl(image) : null;
  const resolvedImageAlt =
    imageAlt || `${resolvedTitle || siteConfig.name} on ${siteConfig.name}`;

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    openGraph: {
      title: resolvedTitle,
      description,
      url: pageUrl,
      siteName: siteConfig.name,
      type: "website",
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                width: imageWidth,
                height: imageHeight,
                alt: resolvedImageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
    alternates: {
      canonical: pageUrl,
    },
    robots,
  };
}

export function createGeneratorMetadata(generator) {
  return createPageMetadata({
    title: generator.title,
    description: generator.description,
    path: generator.path,
    image: socialImagePath(generator.id),
  });
}

export function createInfoPageMetadata(config) {
  return createPageMetadata({
    ...config,
    image: socialImagePath(),
  });
}
