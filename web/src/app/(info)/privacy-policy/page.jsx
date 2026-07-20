import PrivacyPolicy from "@/features/legal/PrivacyPolicy";
import { infoRoutes } from "@/config/routes";
import { createInfoPageMetadata } from "@/shared/seo/metadata";

export const metadata = createInfoPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn what information Randomeower handles when you use its generators or contact form.",
  keywords:
    "Randomeower privacy policy, user privacy, contact information, external services",
  path: infoRoutes.privacy,
  robots: { index: false, follow: false },
});

export default function Page() {
  return <PrivacyPolicy />;
}
