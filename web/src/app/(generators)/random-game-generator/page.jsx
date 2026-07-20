import GameGenerator from "@/features/generators/game/GameGenerator";
import GameSeo, { gameFaqItems } from "@/features/generators/game/GameSeo";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

const generator = getGenerator("game");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  return (
    <GeneratorPage
      generator={generator}
      seo={<GameSeo />}
      faqItems={gameFaqItems}
    >
      <GameGenerator generator={generator} />
    </GeneratorPage>
  );
}
