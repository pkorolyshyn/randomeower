import TeamNameGenerator from "@/features/generators/team-name/TeamNameGenerator";
import TeamNameSeo, {
  teamNameFaqItems,
} from "@/features/generators/team-name/TeamNameSeo";
import { generateRandomTeamName } from "@/features/generators/team-name/teamName.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("team-name");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const randomName = generateRandomTeamName();

  return (
    <GeneratorPage
      generator={generator}
      seo={<TeamNameSeo />}
      faqItems={teamNameFaqItems}
    >
      <TeamNameGenerator generator={generator} initialName={randomName} />
    </GeneratorPage>
  );
}
