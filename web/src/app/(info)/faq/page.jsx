import Faq, { faqItems } from "@/features/faq/Faq";
import { infoRoutes } from "@/config/routes";
import { createInfoPageMetadata } from "@/shared/seo/metadata";
import { JsonLd } from "@/shared/components/seo";
import { createFaqStructuredData } from "@/shared/seo/structuredData";

export const metadata = createInfoPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about Randomeower. Learn how our random generators work, what services we offer, and more in our FAQ section.",
  keywords:
    "Randomeower FAQ, frequently asked questions, random generator help, how random generator works, support, Randomeower guide",
  path: infoRoutes.faq,
});

export default function Page() {
  return (
    <>
      <Faq />
      <JsonLd
        data={createFaqStructuredData(faqItems, { path: infoRoutes.faq })}
      />
    </>
  );
}
