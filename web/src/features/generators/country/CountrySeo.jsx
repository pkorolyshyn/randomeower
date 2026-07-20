import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

const faqContent = (
  <>
    <AnswerSection title="What is a Random Country Generator?">
      <p>
        A Random Country Generator gives you a country to explore without having
        to choose one yourself first. It is useful for geography practice,
        travel inspiration, quizzes, classroom activities, or simply learning
        about places you do not normally read about.
      </p>

      <p>
        The result is more than just a country name. It can also show details
        that help you understand the place right away.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        You can generate a country immediately, or narrow the result first with
        the available filters.
      </p>

      <CustomList
        items={[
          <>
            <b>Continents:</b> limit the result to one or more parts of the
            world.
          </>,
          <>
            <b>Minimum population:</b> avoid very small countries or territories
            if you want a larger-population result.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="What Can the Result Include?">
      <p>
        A generated country can include details such as the official name,
        continent, capital city, population, languages, currencies, area, and a
        map view.
      </p>

      <p>
        That makes the tool useful not only for picking a country at random, but
        also for learning something about it immediately.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Country Picker?">
      <CustomList
        items={[
          <>
            <b>Geography practice:</b> for classes, quizzes, and self-study.
          </>,
          <>
            <b>Travel inspiration:</b> when you want a new destination to learn
            about.
          </>,
          <>
            <b>Project starting points:</b> when you need a country for a
            writing prompt, classroom task, or research idea.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const countryFaqItems = defineFaqItemsFromSections(faqContent);

export default function CountrySeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={countryFaqItems} />
    </SeoLayout>
  );
}
