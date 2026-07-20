import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Name Generator?">
      <p>
        A Random Name Generator gives you a name suggestion based on the options
        you choose. It is useful when you need a name for a character, story,
        game profile, classroom example, prototype, or any other situation where
        you want a quick name without brainstorming from scratch.
      </p>

      <p>
        The tool works best when you want randomness with a little structure,
        rather than a completely unfiltered result.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        Choose the options that matter for your use case, then generate a name.
        You can keep the settings broad for more variety or make them more
        specific before clicking the button.
      </p>

      <CustomList
        items={[
          <>
            <b>Country:</b> changes the name pool to the selected region.
          </>,
          <>
            <b>Gender:</b> lets you focus on male, female, or mixed first-name
            results.
          </>,
          <>
            <b>Surname option:</b> switch between first names only and full
            names.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="What Do the Options Help You Do?">
      <p>
        The available settings make the result more practical for real use
        cases. For example, you can keep it broad for inspiration or tighten it
        up when you need a name that feels closer to a specific background or
        format.
      </p>

      <p>
        Coverage can vary by country because the available name lists are not
        the same for every region.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Name Picker?">
      <CustomList
        items={[
          <>
            <b>Character and story work:</b> for fiction, roleplay, and game
            profiles.
          </>,
          <>
            <b>Idea generation:</b> when you want naming inspiration without
            manually searching lists.
          </>,
          <>
            <b>Mock data and examples:</b> when you need realistic-looking names
            for demos, forms, or test content.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const nameFaqItems = defineFaqItemsFromSections(faqContent);

export default function NameSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={nameFaqItems} />
    </SeoLayout>
  );
}
