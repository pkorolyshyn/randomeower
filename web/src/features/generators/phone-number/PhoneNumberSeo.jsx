import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Phone Number Generator?">
      <p>
        A Random Phone Number Generator creates sample phone numbers that follow
        country-specific formats. It is useful for development, testing, demos,
        examples, and mock data when you do not want to place real personal
        phone numbers into screenshots, forms, or seed data.
      </p>

      <p>
        The output should be treated as sample data, not as verified contact
        information. A generated number can still resemble or match a real
        assignment, so it should not be used as somebody&apos;s actual phone
        number.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        The generator uses the selected country&apos;s calling code and number
        format, then fills the digits randomly while keeping the expected
        structure.
      </p>

      <CustomList
        items={[
          <>
            <b>Country selection:</b> changes the phone-number format and
            calling code.
          </>,
          <>
            <b>Quantity selection:</b> lets you generate multiple sample numbers
            at once.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="What Is the Tool Good For?">
      <CustomList
        items={[
          <>
            <b>Form and validation testing:</b> check how your app handles
            country-specific number formats.
          </>,
          <>
            <b>Mock data:</b> populate demos, prototypes, examples, and seed
            records.
          </>,
          <>
            <b>UI work:</b> fill screenshots, profile cards, or contact fields
            without exposing real data.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="When Should You Use It Carefully?">
      <p>
        This generator is useful for sample data, not for calling, texting, or
        account verification. Do not use generated numbers for impersonation,
        spam, or attempts to bypass legitimate verification systems.
      </p>
    </AnswerSection>
  </>
);

export const phoneNumberFaqItems = defineFaqItemsFromSections(faqContent);

export default function PhoneNumberSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={phoneNumberFaqItems} />
    </SeoLayout>
  );
}
