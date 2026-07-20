import { infoRoutes } from "@/config/routes";
import GeneratorCatalogPage from "@/features/generators/catalog/GeneratorCatalogPage";
import { createInfoPageMetadata } from "@/shared/seo/metadata";

export const metadata = createInfoPageMetadata({
  title: "All Random Generators",
  description:
    "Explore every Randomeower random generator in one place, including movies, games, restaurants, websites, countries, colors, passwords, names, UUIDs, IP addresses, and more.",
  path: infoRoutes.generators,
});

export default function Page() {
  return <GeneratorCatalogPage />;
}
