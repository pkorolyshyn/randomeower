import { Image } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faStar } from "@fortawesome/free-solid-svg-icons";
import clsx from "clsx";
import { ScoreChart } from "@/shared/components/score";
import NextImage from "next/image";
import {
  formatCurrency,
  formatDate,
  formatRuntime,
} from "@/shared/utils/displayFormatters";
import { getSafeExternalUrl } from "@/shared/utils/externalUrls";

function getYearFromDate(dateString) {
  return dateString ? new Date(dateString).getFullYear() : "";
}

function formatReviewDate(dateString) {
  return formatDate(dateString, {
    fallback: "",
    locale: undefined,
    format: { year: "numeric", month: "long", day: "numeric" },
  });
}

function transformRatingToPercentage(rating) {
  return Math.floor(parseFloat(rating || 0) * 10);
}

function getTrailerId(videos) {
  const results = videos?.results || [];

  return (
    results.find((item) => /trailer/i.test(item.name))?.key || results[0]?.key
  );
}

function getTruncatedText(originalText) {
  const truncatedText = originalText.substring(0, 250).trim();
  const lastSpaceIndex = truncatedText.lastIndexOf(" ");

  return lastSpaceIndex > 0
    ? truncatedText.substring(0, lastSpaceIndex)
    : truncatedText;
}

function DetailItem({ label, value }) {
  return (
    <li className="mb-3.5 mr-0 box-border w-3/12 pr-5 text-left">
      <div className="mb-1 mt-5 text-sm font-medium md:text-lg">{label}</div>
      <div className="text-xs md:text-base">{value}</div>
    </li>
  );
}

function AdditionalMovieInfo({ details, isSeries }) {
  const formatLanguage = new Intl.DisplayNames(["en"], { type: "language" });
  const currencyOptions = {
    fallback: "-",
    zeroIsMissing: true,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  };
  const detailItems = isSeries
    ? [
        { label: "Status", value: details.status },
        {
          label: "Creator",
          value:
            details.created_by?.[0]?.name || details.networks?.[0]?.name || "-",
        },
        { label: "Type", value: details.type || "-" },
        { label: "Network", value: details.networks?.[0]?.name || "-" },
      ]
    : [
        { label: "Status", value: details.status },
        {
          label: "Language",
          value: details.original_language
            ? formatLanguage.of(details.original_language)
            : "-",
        },
        {
          label: "Budget",
          value: formatCurrency(details.budget, currencyOptions),
        },
        {
          label: "Revenue",
          value: formatCurrency(details.revenue, currencyOptions),
        },
      ];

  return (
    <>
      <div
        className={clsx(
          "mx-0 mb-2 mt-1 text-xs font-normal italic opacity-70 md:mb-5 md:mt-1 md:text-[17px]",
          { hidden: !details.tagline },
        )}
      >
        {details.tagline}
      </div>

      <div
        className={clsx("mb-2 block text-sm font-medium md:text-base", {
          hidden: !details.overview,
        })}
      >
        Overview
      </div>

      <div
        className={clsx("block text-xs md:text-base", {
          hidden: !details.overview,
        })}
      >
        {details.overview}
      </div>

      <ol className="m-0 flex w-full list-inside list-none p-0">
        {detailItems.map((item) => (
          <DetailItem key={item.label} {...item} />
        ))}
      </ol>
    </>
  );
}

function Review({ review, reviewText }) {
  const reviewUrl = getSafeExternalUrl(review.url);
  const hasTruncatedContent = review.content.length > 250;

  return (
    <div className="mb-5 rounded-xl border border-slate-200 bg-white p-5 shadow-custom">
      <div className="mb-3.5 flex w-full items-center">
        <div className="mr-3 w-12">
          <NextImage
            className="rounded-full"
            src={
              review.author_details.avatar_path
                ? `https://www.themoviedb.org/t/p/w45_and_h45_face/${review.author_details.avatar_path}`
                : "/default-profile-avatar.webp"
            }
            alt={review.author_details.username}
            width={48}
            height={48}
          />
        </div>

        <div>
          <div className="text-lg font-semibold">
            A review by {review.author_details.username}
          </div>

          <div className="flex items-center">
            <div className="mr-2 inline-flex items-center justify-center rounded-md border-0 bg-black py-0.5 pl-1.5 pr-2 text-xs font-semibold text-white">
              <FontAwesomeIcon icon={faStar} className="mr-0.5 text-[8px]" />
              {review.author_details.rating
                ? `${review.author_details.rating}.0`
                : "-"}
            </div>

            <div className="text-base">
              {formatReviewDate(review.created_at)}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap whitespace-pre-wrap text-base">
        <span>{reviewText}</span>

        {hasTruncatedContent && reviewUrl ? (
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1.5 cursor-pointer text-inherit underline duration-300 hover:opacity-60"
          >
            Read the rest
          </a>
        ) : null}
      </div>
    </div>
  );
}

function Reviews({ reviews }) {
  return reviews.slice(0, 2).map((review) => {
    const reviewText =
      review.content.length > 250
        ? `${getTruncatedText(review.content)}...`
        : review.content;

    return (
      <Review
        key={`${review.author_details.username}-${review.created_at}`}
        review={review}
        reviewText={reviewText}
      />
    );
  });
}

export default function MovieTvResult({ details, isSeries, generatorId }) {
  const title = details.title || details.name;
  const year = getYearFromDate(
    isSeries ? details.first_air_date : details.release_date,
  );
  const trailerId = getTrailerId(details.videos);
  const encodedTrailerId = trailerId ? encodeURIComponent(trailerId) : "";
  const score = transformRatingToPercentage(details.vote_average);
  const reviews = details.reviews?.results || [];

  return (
    <>
      <div
        className="border-b border-solid border-b-[#200b4a] bg-cover bg-[left_calc((50vw_-_170px)_-_340px)_top] bg-no-repeat text-white"
        style={{
          backgroundImage: details.backdrop_path
            ? `url(https://www.themoviedb.org/t/p/w1920_and_h800_multi_faces/${details.backdrop_path})`
            : "none",
        }}
      >
        <div
          className="flex flex-col p-5 md:px-28 md:py-16"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgb(22 21 21) calc((50vw - 170px) - 340px), rgb(31 24 46 / 84%) 50%, rgb(42 34 58 / 84%) 100%)",
          }}
        >
          <div className="flex">
            <div
              className={clsx("hidden [&_.ant-image-mask]:rounded-xl", {
                "!block !min-w-[100px] rounded-xl lg:!min-w-[300px]":
                  details.poster_path,
              })}
            >
              <Image.PreviewGroup>
                <Image
                  className="self-center rounded-xl !h-[150px] lg:self-auto lg:!h-[450px]"
                  src={`https://image.tmdb.org/t/p/w600_and_h900_bestv2/${details.poster_path}`}
                  alt={`${title} poster`}
                />
              </Image.PreviewGroup>
            </div>

            <div className="mx-3 my-0 flex min-w-[70%] flex-col flex-wrap items-start justify-center lg:mx-11">
              <div className="flex flex-wrap items-baseline">
                <div
                  data-testid={`${generatorId}-result-title`}
                  className="mb-1 text-lg font-bold lg:text-4xl"
                >
                  {title}&nbsp;
                </div>
                <div className="text-lg opacity-80 lg:text-4xl">
                  {year ? `(${year})` : ""}
                </div>
              </div>

              {!isSeries ? (
                <div className="mb-2 flex flex-wrap text-xs md:mb-0 lg:text-base">
                  <div className='hidden after:mx-2 after:my-0 after:text-lg after:leading-none after:content-["•"] lg:block'>
                    {formatDate(details.release_date, {
                      fallback: "",
                      format: null,
                    })}{" "}
                    (US)
                  </div>

                  <div className='after:mx-2 after:my-0 after:text-lg after:leading-none lg:after:content-["•"]'>
                    {details.genres?.map((genre) => genre.name).join(", ")}
                  </div>

                  <div className="hidden after:mx-2 after:my-0 after:text-lg after:leading-none lg:block">
                    {formatRuntime(details.runtime, { fallback: "-" })}
                  </div>
                </div>
              ) : (
                <div className="mb-2 flex flex-wrap text-xs md:mb-0 md:text-base">
                  <div className='after:mx-2 after:my-0 after:text-lg after:leading-none after:content-["•"]'>
                    {details.genres?.map((genre) => genre.name).join(", ")}
                  </div>

                  <div className='after:mx-2 after:my-0 after:text-lg after:leading-none lg:after:content-["•"]'>
                    {details.number_of_seasons}{" "}
                    {details.number_of_seasons > 1 ? "seasons" : "season"}
                  </div>

                  <div className='hidden after:mx-2 after:my-0 after:text-lg after:leading-none after:content-["•"] lg:block'>
                    {details.number_of_episodes}{" "}
                    {details.number_of_episodes > 1 ? "episodes" : "episode"}
                  </div>

                  <div
                    className={clsx("hidden", {
                      "hidden after:mx-2 after:my-0 after:text-lg after:leading-none lg:!block":
                        details.episode_run_time?.length > 0,
                    })}
                  >
                    ~
                    {formatRuntime(details.episode_run_time?.[0], {
                      fallback: "-",
                    })}
                  </div>
                </div>
              )}

              <div className="my-0 flex items-center justify-start md:my-3 lg:my-6">
                <ScoreChart
                  score={score}
                  textClassName="ml-[5px] -mt-px md:mt-0.5"
                />

                <div className="text-xs font-semibold lg:text-[17px] lg:leading-6">
                  User
                  <br />
                  Score
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${encodedTrailerId}`}
                  className={clsx(
                    "ml-8 text-xs font-semibold text-inherit no-underline duration-300 hover:opacity-60 lg:text-[17px]",
                    { hidden: !trailerId },
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon
                    icon={faPlay}
                    className="mr-2 text-xs lg:text-base"
                  />
                  Play Trailer
                </a>
              </div>

              <div className="hidden w-full lg:block">
                <AdditionalMovieInfo details={details} isSeries={isSeries} />
              </div>
            </div>
          </div>

          <div className="block w-full lg:hidden">
            <AdditionalMovieInfo details={details} isSeries={isSeries} />
          </div>
        </div>
      </div>

      <div
        className={clsx(
          "flex items-start gap-12 px-2 pb-0 pt-2.5 md:px-28 md:pt-5",
          { hidden: !trailerId },
        )}
      >
        <div
          className={clsx(
            "w-full border-t border-solid border-t-[#d7d7d7] lg:w-9/12",
            { "!w-full px-4 py-0 lg:px-12": reviews.length <= 1 },
          )}
        >
          <div className="my-2 text-xl font-semibold md:my-3.5">Trailer</div>

          <div>
            <div className="relative w-full overflow-hidden pt-[56.25%]">
              <iframe
                className="absolute left-0 top-0 h-full w-full rounded-xl border border-slate-200 shadow-custom"
                src={`https://www.youtube.com/embed/${encodedTrailerId}`}
                allowFullScreen
                title={`${title} trailer`}
              />
            </div>
          </div>
        </div>

        <div
          className={clsx(
            "hidden min-h-[50px] w-[30%] border-t border-solid border-t-[#d7d7d7] lg:block",
            { "!hidden": reviews.length <= 1 },
          )}
        >
          <div className="my-3.5 text-xl font-semibold">Reviews</div>
          <Reviews reviews={reviews} />
        </div>
      </div>
    </>
  );
}
