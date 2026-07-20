export const siteConfig = Object.freeze({
  name: "Randomeower",
  origin: "https://www.randomeower.com",
  locale: "en-US",
  language: "en",
  logoPath: "/logo.png",
  contactEmail: "contact@randomeower.com",
  linkedinUrl: "https://www.linkedin.com/in/pavlo-korolyshyn/",
  repositoryUrl: "https://github.com/pkorolyshyn/randomeower",
  socialImageRevision: "2026-07-10",
  description:
    "Explore random generators for movies, TV shows, games, restaurants, websites, countries, drawing ideas, names, passwords, colors, and developer tools.",
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
});

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.origin}/`).toString();
}

export function socialImagePath(id = "site") {
  return `/social-image/${encodeURIComponent(id)}?v=${siteConfig.socialImageRevision}`;
}

export const siteSchemaIds = Object.freeze({
  organization: `${siteConfig.origin}/#organization`,
  website: `${siteConfig.origin}/#website`,
});
