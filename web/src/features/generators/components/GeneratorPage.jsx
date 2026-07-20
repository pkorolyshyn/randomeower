import { JsonLd } from "@/shared/components/seo";
import { createGeneratorStructuredData } from "@/shared/seo/structuredData";

export default function GeneratorPage({ generator, children, seo, faqItems }) {
  return (
    <>
      {children}
      {seo}
      <JsonLd data={createGeneratorStructuredData(generator, faqItems)} />
    </>
  );
}
