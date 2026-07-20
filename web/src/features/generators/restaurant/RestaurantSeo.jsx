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
    <AnswerSection title="What is a Random Restaurant Generator?">
      <p>
        A Random Restaurant Generator helps you decide where to eat when the
        problem is not a lack of options, but too many of them. Instead of
        debating the same places or scrolling through long lists, you get one
        restaurant suggestion based on your selected location.
      </p>

      <p>
        It is useful for everyday meals, date nights, travel planning, or group
        decisions where nobody wants to keep comparing twenty different places.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        The tool keeps the process simple. Choose a country, choose a city, and
        generate a result. The goal is not to replace your final decision; it is
        to give you a practical starting point much faster.
      </p>

      <CustomList
        items={[
          <>
            <b>Country:</b> limits the search to the area you want.
          </>,
          <>
            <b>City:</b> makes the result locally relevant instead of fully
            random worldwide.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="What Can the Result Include?">
      <p>
        Depending on the listing, the result can include details such as the
        restaurant name, rating, review count, cuisine, address, phone number,
        opening hours, and website.
      </p>

      <p>
        That gives you enough context to decide whether the suggestion is worth
        trying or whether you want to generate another one.
      </p>
    </AnswerSection>

    <AnswerSection title="Where Does the Restaurant Data Come From?">
      <p>
        Restaurant details are powered by data connected to{" "}
        <ExternalLink href="https://www.tripadvisor.com/">
          Tripadvisor
        </ExternalLink>
        . That helps the generator return real listings with useful context
        instead of just a restaurant name on its own.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Restaurant Picker?">
      <CustomList
        items={[
          <>
            <b>Choice fatigue:</b> when too many restaurant options are slowing
            the decision down.
          </>,
          <>
            <b>Trying somewhere new:</b> when you want to break the habit of
            picking the same places.
          </>,
          <>
            <b>Travel or group plans:</b> when you need a neutral starting point
            that everyone can react to.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const restaurantFaqItems = defineFaqItemsFromSections(faqContent);

export default function RestaurantSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={restaurantFaqItems} />
    </SeoLayout>
  );
}
