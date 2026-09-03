import RestaurantGenerator from "@/features/generators/restaurant/RestaurantGenerator";
import { notFound } from "next/navigation";
import RestaurantSeo, {
  restaurantFaqItems,
} from "@/features/generators/restaurant/RestaurantSeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("restaurant");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  // Temporarily unavailable while Tripadvisor moves access to its new API.
  if (!generator.enabled) {
    notFound();
  }

  return (
    <GeneratorPage
      generator={generator}
      seo={<RestaurantSeo />}
      faqItems={restaurantFaqItems}
    >
      <RestaurantGenerator generator={generator} />
    </GeneratorPage>
  );
}
