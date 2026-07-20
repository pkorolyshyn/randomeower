import HomeHero from "@/features/home/HomeHero";
import FeaturedGenerators from "@/features/home/FeaturedGenerators";
import DiscoveryPanel from "@/features/home/DiscoveryPanel";
import { siteConfig } from "@/config/site";
import { infoRoutes } from "@/config/routes";
import { createPageMetadata } from "@/shared/seo/metadata";

const homeTitle = `${siteConfig.name} - Your Random Adventure`;

export const metadata = createPageMetadata({
  title: { absolute: homeTitle },
  description: siteConfig.description,
  path: infoRoutes.home,
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <FeaturedGenerators />
      <DiscoveryPanel />
    </>
  );
}
