import { ContactEmailLink } from "@/shared/components/seo";
import LegalDocumentLayout from "./LegalDocumentLayout";

export default function TermsAndConditions() {
  return (
    <LegalDocumentLayout
      title="TERMS AND CONDITIONS"
      intro={
        <div className="space-y-3">
          <p>
            Randomeower is a free, non-commercial project that provides random
            suggestions and developer-friendly test data.
          </p>
          <p>Last updated: July 16, 2026.</p>
        </div>
      }
    >
      <div className="space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold">Using Randomeower</h2>

          <p>
            You may use the site for personal, educational, entertainment, and
            development purposes. There are no user accounts or purchases.
          </p>

          <p>
            Results are random suggestions, examples, or information supplied by
            third parties. They are not professional advice and may be
            incomplete, outdated, unavailable, or unsuitable for your needs.
            Verify important information before relying on it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Acceptable use</h2>

          <p>
            Please do not misuse the site, interfere with its operation, bypass
            rate limits, attempt to access credentials, overload the service, or
            use it in a way that violates applicable law or third-party rights.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Third-party services</h2>

          <p>
            Some generators display data, images, ratings, reviews, links, or
            embedded content supplied by external providers. Their own terms,
            privacy policies, availability, and licensing rules apply. A result
            or link does not mean that Randomeower endorses it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Source code and content</h2>

          <p>
            Randomeower source code is available under the license stated in its
            repository. Third-party data, images, names, logos, trademarks,
            reviews, and other provider content remain the property of their
            respective owners and are not automatically covered by the source
            code license.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Availability and responsibility</h2>

          <p>
            The site is provided as-is and may change, stop working, or be
            removed without notice. To the extent permitted by applicable law,
            Randomeower makes no warranties and is not responsible for losses
            caused by using the site, relying on a generated result, or using a
            third-party service.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Changes and contact</h2>

          <p>
            These terms may be updated as the project changes. The date at the
            top will show the latest revision. Questions can be sent to{" "}
            <ContactEmailLink />.
          </p>
        </section>
      </div>
    </LegalDocumentLayout>
  );
}
