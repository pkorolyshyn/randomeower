import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random UUID Generator?">
      <p>
        A Random UUID Generator creates UUID version 4 values that can be used
        as unique identifiers in software projects. UUIDs are common in
        databases, APIs, testing environments, and distributed systems where you
        need an ID that does not depend on a simple incrementing counter.
      </p>

      <p>
        This tool is for fast generation, not for explaining every UUID format.
        It gives you a usable value immediately.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        Each click creates a new UUID v4 result. Version 4 UUIDs are random
        identifiers, which is why they are useful when you want quick,
        low-friction ID creation in development and testing.
      </p>

      <p>
        The value is ready to copy into app code, database seed data, requests,
        or other technical workflows.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a UUID v4 Picker?">
      <CustomList
        items={[
          <>
            <b>Development:</b> when you need IDs for objects, records, or
            resources.
          </>,
          <>
            <b>Testing:</b> when you want realistic unique identifiers for mock
            requests, responses, and sample data.
          </>,
          <>
            <b>Database work:</b> when sequential IDs are not the format you
            want to use.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const uuidFaqItems = defineFaqItemsFromSections(faqContent);

export default function UuidSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={uuidFaqItems} />
    </SeoLayout>
  );
}
