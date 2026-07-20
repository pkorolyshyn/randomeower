import PasswordGenerator from "@/features/generators/password/PasswordGenerator";
import PasswordSeo, {
  passwordFaqItems,
} from "@/features/generators/password/PasswordSeo";
import { generateRandomPassword } from "@/features/generators/password/password.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("password");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const initialPassword = generateRandomPassword();

  return (
    <GeneratorPage
      generator={generator}
      seo={<PasswordSeo />}
      faqItems={passwordFaqItems}
    >
      <PasswordGenerator
        generator={generator}
        initialPassword={initialPassword}
      />
    </GeneratorPage>
  );
}
