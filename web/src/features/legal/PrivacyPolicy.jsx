import { ContactEmailLink } from "@/shared/components/seo";
import LegalDocumentLayout from "./LegalDocumentLayout";

export default function PrivacyPolicy() {
  return (
    <LegalDocumentLayout
      title="PRIVACY POLICY"
      intro={
        <div className="space-y-3">
          <p>
            Randomeower is a small, non-commercial project. It has no user
            accounts, does not sell personal information, and does not use
            advertising or analytics.
          </p>
          <p>Last updated: July 16, 2026.</p>
        </div>
      }
    >
      <div className="space-y-8">
        <section className="space-y-3">
          <h2 className="text-xl font-bold">Information we handle</h2>

          <p>
            Most generators work without asking for personal information. When a
            generator uses an external data provider, the filters or search
            details needed to produce a result are sent to the Randomeower API
            and then to that provider.
          </p>

          <p>
            If you use the contact form, we receive the name, email address, and
            message you submit. We use that information only to read and respond
            to your message. Contact messages are delivered through our email
            provider and may remain in our mailbox as needed for the
            conversation.
          </p>

          <p>
            Like most websites, our hosting providers may receive technical
            request information such as your IP address, browser information,
            requested URL, and request time. The Randomeower API also uses IP
            addresses temporarily in memory to limit excessive requests. The
            application does not store this information in a user database.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">External services</h2>

          <p>
            Some generators rely on third-party services for movies, games,
            restaurants, websites, email delivery, hosted images, maps, and
            videos. Those services may receive technical request information and
            process it under their own privacy policies.
          </p>

          <p>
            Randomeower may also display external links or embedded content.
            Once you interact with an external service, its own privacy terms
            apply.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Cookies and tracking</h2>

          <p>
            Randomeower does not use its own analytics, advertising trackers, or
            account cookies. Embedded content and third-party resources may use
            cookies or similar technologies according to the provider's own
            policies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Your choices</h2>

          <p>
            You can use most of the site without giving us your name or email
            address. You can choose not to use the contact form or interact with
            external links and embedded content.
          </p>

          <p>
            To ask a privacy question or request deletion of a contact message,
            email us at <ContactEmailLink />.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold">Changes to this policy</h2>

          <p>
            We may update this policy when the project or the services it uses
            change. The date at the top will show the latest revision.
          </p>
        </section>
      </div>
    </LegalDocumentLayout>
  );
}
