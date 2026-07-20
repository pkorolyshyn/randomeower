import CountryGenerator from "@/features/generators/country/CountryGenerator";
import CountrySeo, {
  countryFaqItems,
} from "@/features/generators/country/CountrySeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("country");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  return (
    <GeneratorPage
      generator={generator}
      seo={<CountrySeo />}
      faqItems={countryFaqItems}
    >
      <CountryGenerator generator={generator} />
    </GeneratorPage>
  );
}
