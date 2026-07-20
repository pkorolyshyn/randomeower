import UuidGenerator from "@/features/generators/uuid/UuidGenerator";
import UuidSeo, { uuidFaqItems } from "@/features/generators/uuid/UuidSeo";
import { generateRandomUuid } from "@/features/generators/uuid/uuid.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("uuid");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const initialUuid = generateRandomUuid();

  return (
    <GeneratorPage
      generator={generator}
      seo={<UuidSeo />}
      faqItems={uuidFaqItems}
    >
      <UuidGenerator generator={generator} initialUuid={initialUuid} />
    </GeneratorPage>
  );
}
