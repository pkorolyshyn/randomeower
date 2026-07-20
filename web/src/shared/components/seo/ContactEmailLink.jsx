import { siteConfig } from "@/config/site";
import { InlineLink } from "@/shared/components/ui/ExternalLink";

export default function ContactEmailLink({ className }) {
  return (
    <InlineLink
      className={className}
      href={`mailto:${siteConfig.contactEmail}`}
    >
      {siteConfig.contactEmail}
    </InlineLink>
  );
}
