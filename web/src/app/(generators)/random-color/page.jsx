import ColorGenerator from "@/features/generators/color/ColorGenerator";
import ColorSeo, { colorFaqItems } from "@/features/generators/color/ColorSeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("color");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  return (
    <GeneratorPage
      generator={generator}
      seo={<ColorSeo />}
      faqItems={colorFaqItems}
    >
      <ColorGenerator generator={generator} />
    </GeneratorPage>
  );
}
