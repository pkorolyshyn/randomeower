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
    <AnswerSection title="What is a Random Game Generator?">
      <p>
        A Random Game Generator helps you pick something to play without
        spending too long scrolling through stores, backlogs, or recommendation
        lists. Instead of starting from hundreds of options, you get one game
        suggestion and can decide from there.
      </p>

      <p>
        It works well when you want a quick answer, want to try a different
        genre, or need a starting point for your next gaming session.
      </p>
    </AnswerSection>

    <AnswerSection title="How Does the Generator Work?">
      <p>
        You can use the tool in two ways. Leave the filters open for a broader
        random result, or set a few limits before generating if you already know
        the type of game you want.
      </p>

      <CustomList
        items={[
          <>
            <b>Generate immediately:</b> good when you want a fully random pick.
          </>,
          <>
            <b>Use filters first:</b> good when you want the result to stay
            closer to your mood or backlog preferences.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="Available Filters">
      <CustomList
        items={[
          <>
            <b>Genre:</b> narrow the result to a style of game you already want
            to play.
          </>,
          <>
            <b>Release date:</b> focus on newer releases or older titles.
          </>,
          <>
            <b>User score:</b> avoid very poorly received games or target
            stronger player reception.
          </>,
          <>
            <b>Critic score:</b> lean toward games that reviewed better with
            critics.
          </>,
        ]}
      />
    </AnswerSection>

    <AnswerSection title="Where Does the Game Data Come From?">
      <p>
        Game details are sourced from{" "}
        <ExternalLink href="https://www.igdb.com/">IGDB</ExternalLink>.
        Depending on the title, the result can include information such as
        genre, release date, platforms, ratings, screenshots, and trailers.
      </p>

      <p>
        The amount of detail can vary by game, so some results will be more
        complete than others.
      </p>
    </AnswerSection>

    <AnswerSection title="When Should You Use a Random Game Picker?">
      <CustomList
        items={[
          <>
            <b>Backlog overload:</b> when you own too many games and do not want
            to overthink the next one.
          </>,
          <>
            <b>Trying something different:</b> when you want to break out of the
            same few genres.
          </>,
          <>
            <b>Fast decision-making:</b> when one decent suggestion is more
            useful than another huge list.
          </>,
        ]}
      />
    </AnswerSection>
  </>
);

export const gameFaqItems = defineFaqItemsFromSections(faqContent);

export default function GameSeo() {
  return (
    <SeoLayout>
      <FaqAnswerSections items={gameFaqItems} />
    </SeoLayout>
  );
}
