import { generators } from "@/features/generators/catalog/generatorCatalog";
import {
  createGeneratorSocialImage,
  createSiteSocialImage,
} from "@/shared/seo/socialImage";

export const dynamic = "force-static";
export const dynamicParams = false;
export const runtime = "nodejs";

export function generateStaticParams() {
  return [{ id: "site" }, ...generators.map(({ id }) => ({ id }))];
}

export async function GET(_request, { params }) {
  const { id } = await params;

  if (id === "site") {
    return createSiteSocialImage();
  }

  const generator = generators.find((item) => item.id === id);

  if (!generator) {
    return new Response("Social image not found", { status: 404 });
  }

  return createGeneratorSocialImage(generator);
}
