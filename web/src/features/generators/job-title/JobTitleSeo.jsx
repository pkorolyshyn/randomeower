import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Job Title Generator?">
      <p>
        A Random Job Title Generator gives you a job title instantly when you
        need a quick role idea. It is useful for creative writing, classroom
        activities, brainstorming, games, prototypes, and mock data.
      </p>

      <p>
        This tool is intentionally simple. It is for quick inspiration, not for
        detailed career research.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        There are no filters to manage. Click once and the page returns a new
        job title from the generator&apos;s built-in list.
      </p>

      <p>
        That makes it practical when you need a result immediately and do not
        want to spend time narrowing categories first.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Job Title Picker?">
      <CustomList
        items={[
          <>
            <b>Character and story building:</b> when a role can help shape a
            person or scenario.
          </>,
          <>
            <b>Games and prompts:</b> when you need a random occupation for an
            activity or icebreaker.
          </>,
          <>
            <b>Examples and mock data:</b> when you need realistic-looking job
            titles for demos, forms, or sample profiles.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const jobTitleFaqItems = defineFaqItemsFromSections(faqContent);

export default function JobTitleSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={jobTitleFaqItems} />
    </SeoLayout>
  );
}
