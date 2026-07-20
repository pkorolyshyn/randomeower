import RestaurantGenerator from "@/features/generators/restaurant/RestaurantGenerator";
import RestaurantSeo, {
  restaurantFaqItems,
} from "@/features/generators/restaurant/RestaurantSeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("restaurant");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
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
