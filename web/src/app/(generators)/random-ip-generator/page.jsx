import IpGenerator from "@/features/generators/ip/IpGenerator";
import IpSeo, { ipFaqItems } from "@/features/generators/ip/IpSeo";
import { generateRandomIpv4Address } from "@/features/generators/ip/ip.utils";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import GeneratorPage from "@/features/generators/components/GeneratorPage";
import { createGeneratorMetadata } from "@/shared/seo/metadata";

export const dynamic = "force-dynamic";

const generator = getGenerator("ip");

export const metadata = createGeneratorMetadata(generator);

export default function Page() {
  const initialIp = generateRandomIpv4Address();

  return (
    <GeneratorPage generator={generator} seo={<IpSeo />} faqItems={ipFaqItems}>
      <IpGenerator generator={generator} initialIp={initialIp} />
    </GeneratorPage>
  );
}
