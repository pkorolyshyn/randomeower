import Navbar from "@/features/layout/Navbar";
import Footer from "@/features/layout/Footer";
import AntdRegistry from "@/app/_providers/AntdRegistry";
import { absoluteUrl, siteConfig, socialImagePath } from "@/config/site";
import { bodyFont } from "@/config/fonts";
import { JsonLd } from "@/shared/components/seo";
import { createSiteStructuredData } from "@/shared/seo/structuredData";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(`${siteConfig.origin}/`),
  title: {
    template: `%s - ${siteConfig.name}`,
    default: `${siteConfig.name} - Various Randomizers`,
  },
  description: siteConfig.description,
  openGraph: {
    images: [
      {
        url: absoluteUrl(socialImagePath()),
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} random generators`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [absoluteUrl(socialImagePath())],
  },
  ...(siteConfig.googleVerification
    ? { verification: { google: siteConfig.googleVerification } }
    : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang={siteConfig.language}>
      <body className={`${bodyFont.className} ${bodyFont.variable}`}>
        <JsonLd data={createSiteStructuredData()} />
        <Navbar />

        <AntdRegistry>{children}</AntdRegistry>

        <Footer />
      </body>
    </html>
  );
}
