import JobTitleGenerator from "@/features/generators/job-title/JobTitleGenerator";
import JobTitleSeo, {
  jobTitleFaqItems,
} from "@/features/generators/job-title/JobTitleSeo";
import { generateRandomJobTitle } from "@/features/generators/job-title/jobTitle.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("job-title");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const randomJobTitle = generateRandomJobTitle();

  return (
    <GeneratorPage
      generator={generator}
      seo={<JobTitleSeo />}
      faqItems={jobTitleFaqItems}
    >
      <JobTitleGenerator
        generator={generator}
        initialJobTitle={randomJobTitle}
      />
    </GeneratorPage>
  );
}
