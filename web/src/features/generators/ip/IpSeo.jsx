import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random IP Generator?">
      <p>
        A Random IP Generator creates IPv4-style addresses for quick examples,
        testing, and mock data. It is useful when you need an address-shaped
        value for UI work, parser checks, sample logs, or development tasks.
      </p>

      <p>
        The important limit is this: a random IPv4 string is not the same thing
        as a documentation-safe or production-safe address. Treat the result as
        sample data, not as something you should rely on in a live network.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        The tool creates a new IPv4-style value in dotted-decimal format each
        time you click the button. It is designed for quick generation, so there
        are no filters to manage first.
      </p>

      <p>
        That makes it useful when you need a placeholder fast, but it also means
        you should apply your own judgment before using the result anywhere
        outside a mock or test context.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random IPv4 Picker?">
      <CustomList
        items={[
          <>
            <b>UI and form testing:</b> when you need an IP-shaped value in a
            field or validation flow.
          </>,
          <>
            <b>Mock data:</b> when you need example addresses for demos, logs,
            or development fixtures.
          </>,
          <>
            <b>Education:</b> when you want a quick example of IPv4 formatting
            without using a real user&apos;s address.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const ipFaqItems = defineFaqItemsFromSections(faqContent);

export default function IpSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={ipFaqItems} />
    </SeoLayout>
  );
}
