import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import { ExternalLink } from "@/shared/components/ui";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Website Generator?">
      <p>
        A Random Website Generator sends you to a randomly selected website when
        you want to discover something outside your usual browsing routine. It
        is a simple way to surface a new article, tool, project, or niche site
        without already knowing what to search for.
      </p>

      <p>
        It works best as a discovery tool. The point is not to find one exact
        answer, but to open a new path you might not have opened yourself.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        You can use the tool with no category selected for a broader result, or
        choose a category first if you want the destination to stay closer to a
        specific type of content.
      </p>

      <CustomList
        items={[
          <>
            <b>All categories:</b> better when you want a wider surprise.
          </>,
          <>
            <b>Specific category:</b> better when you want random discovery with
            some direction.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="Where Do the Website Results Come From?">
      <p>
        The generator uses{" "}
        <ExternalLink href="https://developers.google.com/custom-search">
          Google Programmable Search Engine
        </ExternalLink>{" "}
        to discover websites across different categories.
      </p>

      <p>
        The destination is still an external site, so quality, availability, and
        relevance can vary. If a result is not useful, the easiest next step is
        to go back and generate another one.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Website Picker?">
      <CustomList
        items={[
          <>
            <b>Curiosity browsing:</b> when you want to discover something new
            without a fixed plan.
          </>,
          <>
            <b>Creative inspiration:</b> when you want to get outside the same
            feeds and tabs.
          </>,
          <>
            <b>Category-based exploration:</b> when you want randomness but
            still want the result to stay in a certain topic area.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const websiteFaqItems = defineFaqItemsFromSections(faqContent);

export default function WebsiteSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={websiteFaqItems} />
    </SeoLayout>
  );
}
