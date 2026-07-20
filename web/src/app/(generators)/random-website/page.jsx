import WebsiteGenerator from "@/features/generators/website/WebsiteGenerator";
import WebsiteSeo, {
  websiteFaqItems,
} from "@/features/generators/website/WebsiteSeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("website");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  return (
    <GeneratorPage
      generator={generator}
      seo={<WebsiteSeo />}
      faqItems={websiteFaqItems}
    >
      <WebsiteGenerator generator={generator} />
    </GeneratorPage>
  );
}
