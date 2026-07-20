import { infoRoutes } from "@/config/routes";
import {
  desktopNavigationGenerators,
  generatorGroups,
  generators,
} from "@/features/generators/catalog/generatorCatalog";

export const desktopNavigationLinks = desktopNavigationGenerators.map(
  ({ name, path }) => ({ name, href: path }),
);

export const mobileNavigationGroups = generatorGroups.map((group) => ({
  title: group.title,
  links: generators
    .filter(({ category }) => category === group.id)
    .map(({ name, path }) => ({ name, href: path })),
}));

export const mobileFooterLinks = [
  { name: "FAQ", href: infoRoutes.faq },
  { name: "Contact", href: infoRoutes.contact },
  { name: "Privacy", href: infoRoutes.privacy },
];
