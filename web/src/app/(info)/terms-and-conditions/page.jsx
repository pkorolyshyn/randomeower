import TermsAndConditions from "@/features/legal/TermsAndConditions";
import { infoRoutes } from "@/config/routes";
import { createInfoPageMetadata } from "@/shared/seo/metadata";

export const metadata = createInfoPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review the Terms & Conditions of Randomeower. Learn about the rules, rights, and responsibilities for using our random generators and other services.",
  keywords:
    "Randomeower terms and conditions, usage policy, website rules, user agreement, terms of service",
  path: infoRoutes.terms,
  robots: { index: false, follow: false },
});

export default function Page() {
  return <TermsAndConditions />;
}
