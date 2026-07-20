import {
  AnswerSection,
  CustomList,
  FaqAnswerSections,
} from "@/shared/components/seo";
import { defineFaqItemsFromSections } from "@/shared/seo/faqItems";
import { ExternalLink } from "@/shared/components/ui";
import SeoLayout from "@/features/generators/components/GeneratorSeoLayout";

function createMovieTvFaqContent(type = "movie") {
  const isSeries = type === "tv";
  const subject = isSeries ? "TV show" : "movie";
  const subjects = isSeries ? "TV shows" : "movies";
  const resultName = isSeries ? "series" : "title";

  return (
    <>
      <AnswerSection
        title={`What is a Random ${subject === "movie" ? "Movie" : "TV Show"} Generator?`}
      >
        <p>
          A Random {subject} Generator helps you choose something to watch
          without spending another twenty minutes browsing streaming apps,
          watchlists, or review sites. It gives you one {subject} suggestion so
          you can make a decision faster.
        </p>
        <p>
          It is useful when you want a new {resultName}, want to explore a genre
          you usually ignore, or simply need a starting point.
        </p>
      </AnswerSection>

      <AnswerSection title="How Does the Generator Work?">
        <p>
          Use the tool without filters for a broader random result, or narrow
          the pool first when you already know part of what you want.
        </p>
        <CustomList
          items={[
            <>
              <b>Generate immediately:</b> good when you want a wider surprise.
            </>,
            <>
              <b>Filter first:</b> good when you want the suggestion to stay
              closer to your mood or taste.
            </>,
          ]}
        />
      </AnswerSection>

      <AnswerSection title="Available Filters">
        <CustomList
          items={[
            <>
              <b>Genre:</b> focus on the kind of {subject} you want to watch.
            </>,
            <>
              <b>Release date:</b> narrow the result to a time period.
            </>,
            <>
              <b>User score:</b> avoid weak audience reception.
            </>,
            <>
              <b>Runtime:</b> target shorter or longer{" "}
              {isSeries ? "episodes" : "movies"}.
            </>,
          ]}
        />
      </AnswerSection>

      <AnswerSection
        title={`Where Does the ${subject === "movie" ? "Movie" : "TV Show"} Data Come From?`}
      >
        <p>
          {isSeries ? "TV show" : "Movie"} details are sourced from{" "}
          <ExternalLink href="https://www.themoviedb.org/">
            The Movie Database (TMDb)
          </ExternalLink>
          . Depending on the {resultName}, the result can include genres,
          ratings, artwork, an overview, release details, and other information.
        </p>
        <p>
          Some entries are more complete than others, so the available detail
          can vary between results.
        </p>
      </AnswerSection>

      <AnswerSection
        title={`When Should You Use a Random ${subject === "movie" ? "Movie" : "TV Show"} Picker?`}
      >
        <CustomList
          items={[
            <>
              <b>Choice fatigue:</b> when too many {subjects} are slowing you
              down.
            </>,
            <>
              <b>Trying something different:</b> when you want to leave your
              usual routine.
            </>,
            <>
              <b>Fast decisions:</b> when one useful suggestion beats another
              long browse.
            </>,
          ]}
        />
      </AnswerSection>
    </>
  );
}

export function createMovieTvFaqItems(type = "movie") {
  return defineFaqItemsFromSections(createMovieTvFaqContent(type));
}

export default function MovieTvSeo({
  type = "movie",
  faqItems = createMovieTvFaqItems(type),
}) {
  return (
    <SeoLayout>
      <FaqAnswerSections items={faqItems} />
    </SeoLayout>
  );
}
