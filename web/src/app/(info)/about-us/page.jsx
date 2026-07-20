import AboutUs from "@/features/about/AboutUs";
import { infoRoutes } from "@/config/routes";
import { createInfoPageMetadata } from "@/shared/seo/metadata";

export const metadata = createInfoPageMetadata({
  title: "About Us",
  description:
    "Learn about Randomeower, a playful collection of random generators for movies, games, restaurants, websites, developer tools, and everyday choices.",
  keywords:
    "random generator platform, Randomeower, about Randomeower, random game generator, random movie generator, fun generators",
  path: infoRoutes.about,
});

export default function Page() {
  return <AboutUs />;
}
