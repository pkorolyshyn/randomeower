import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Team Name Generator?">
      <p>
        A Random Team Name Generator gives you quick team-name ideas when your
        group needs a name but nobody wants to spend too long brainstorming. It
        is useful for sports teams, gaming groups, trivia nights, work events,
        school projects, and casual group chats.
      </p>

      <p>
        The tool is meant to save time and momentum. You get a suggestion
        immediately, then decide whether to keep it or generate another one.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        This generator keeps things simple. There are no filters to manage. Each
        click returns a fresh team-name idea from the generator&apos;s built-in
        name pool.
      </p>

      <p>
        That makes it useful when you want fast inspiration instead of a long
        naming process.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Team Name Picker?">
      <CustomList
        items={[
          <>
            <b>Sports and fantasy leagues:</b> when the group needs a name fast.
          </>,
          <>
            <b>Gaming, trivia, and events:</b> when you want something memorable
            without overthinking it.
          </>,
          <>
            <b>Workshops and classroom groups:</b> when you need a quick team
            label for collaboration.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const teamNameFaqItems = defineFaqItemsFromSections(faqContent);

export default function TeamNameSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={teamNameFaqItems} />
    </SeoLayout>
  );
}
