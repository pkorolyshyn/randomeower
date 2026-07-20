import ThingsToDrawGenerator from "@/features/generators/things-to-draw/ThingsToDrawGenerator";
import ThingsToDrawSeo, {
  thingsToDrawFaqItems,
} from "@/features/generators/things-to-draw/ThingsToDrawSeo";
import { getRandomDrawingImageNumber } from "@/features/generators/things-to-draw/thingsToDraw.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("things-to-draw");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const initialImageNumber = getRandomDrawingImageNumber();

  return (
    <GeneratorPage
      generator={generator}
      seo={<ThingsToDrawSeo />}
      faqItems={thingsToDrawFaqItems}
    >
      <ThingsToDrawGenerator
        generator={generator}
        initialImageNumber={initialImageNumber}
      />
    </GeneratorPage>
  );
}
