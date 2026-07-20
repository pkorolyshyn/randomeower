import NameGenerator from "@/features/generators/name/NameGenerator";
import NameSeo, { nameFaqItems } from "@/features/generators/name/NameSeo";
import { generateRandomName } from "@/features/generators/name/name.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("name");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const initialName = generateRandomName();

  return (
    <GeneratorPage
      generator={generator}
      seo={<NameSeo />}
      faqItems={nameFaqItems}
    >
      <NameGenerator generator={generator} initialName={initialName} />
    </GeneratorPage>
  );
}
