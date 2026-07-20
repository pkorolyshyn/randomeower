"use client";

import { useState } from "react";
import dayjs from "dayjs";
import movieGenresList from "./data/movieGenres.json";
import seriesGenresList from "./data/seriesGenres.json";
import {
  searchMovies,
  getMovieDetails,
  searchSeries,
  getSeriesDetails,
} from "./movieTv.api";
import {
  GeneratorWorkspace,
  ProviderBadge,
  GeneratorControlsGrid,
  GeneratorGenreField,
  GeneratorRangeField,
  GeneratorYearRangeField,
  GeneratorAction,
  GeneratorButton,
  GeneratorAsyncState,
} from "@/features/generators/components";
import { getRandomInteger } from "@/shared/utils/randomSelection";
import MovieTvResult from "./MovieTvResult";
import useGeneratorRequest from "@/features/generators/hooks/useGeneratorRequest";
import { Divider } from "@/shared/components/ui";
import {
  DATE_FORMAT,
  PERCENTAGE_MARKS,
} from "@/features/generators/constants/filterPresets";

const RUNTIME_MARKS = Object.freeze({
  30: "30m",
  180: "180m",
  330: "330m",
});

export default function MovieTvGenerator({ generator, type = "movie" }) {
  const isSeries = type === "tv";

  const currentYear = new Date().getFullYear();
  const defaultDecade = dayjs("2010");
  const previousMonthDate = dayjs().subtract(1, "month").format(DATE_FORMAT);
  const defaultReleaseDate = [null, previousMonthDate];

  const [details, setDetails] = useState(null);
  const { isLoading, isEmpty, isError, markEmpty, run } = useGeneratorRequest();

  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedReleaseDate, setSelectedReleaseDate] =
    useState(defaultReleaseDate);
  const [selectedUserScore, setSelectedUserScore] = useState([0, 10]);
  const [selectedRuntime, setSelectedRuntime] = useState([30, 330]);

  const handleGenresSelection = (value) => {
    setSelectedGenres(value.length > 1 ? value.join("|") : value);
  };

  const handleReleaseDateSelection = (value) => {
    if (!value) {
      setSelectedReleaseDate(defaultReleaseDate);
      return;
    }

    let [startDate, endDate] = value.map((item) =>
      item ? dayjs(item).format(DATE_FORMAT) : null,
    );

    startDate = startDate
      ? dayjs(startDate).startOf("year").format(DATE_FORMAT)
      : null;

    endDate = endDate
      ? dayjs(endDate).endOf("year").format(DATE_FORMAT)
      : previousMonthDate;

    setSelectedReleaseDate([startDate, endDate]);
  };

  const handleUserScoreSelection = (value) => {
    setSelectedUserScore(value.map((item) => item / 10));
  };

  const handleGetMovieClick = async () => {
    const randomPage = getRandomInteger(1, 20);

    await run(
      async () => {
        if (isSeries) {
          const seriesId = await searchSeries(
            randomPage,
            selectedGenres,
            selectedUserScore,
          );

          if (!Number.isInteger(seriesId)) {
            setDetails(null);
            markEmpty();
            return;
          }

          const seriesDetails = await getSeriesDetails(seriesId);
          setDetails(seriesDetails);
          return;
        }

        const movieId = await searchMovies(
          randomPage,
          selectedGenres,
          selectedReleaseDate,
          selectedUserScore,
          selectedRuntime,
        );

        if (!Number.isInteger(movieId)) {
          setDetails(null);
          markEmpty();
          return;
        }

        const movieDetails = await getMovieDetails(movieId);
        setDetails(movieDetails);
      },
      {
        onError: (error) => {
          console.error("Error fetching TMDB result:", error);
          setDetails(null);
        },
      },
    );
  };

  const buttonText = isSeries ? "Get a random TV show" : "Get a random movie";
  const panelTitle = isSeries
    ? "Choose TV show filters"
    : "Choose movie filters";
  const panelDescription = isSeries
    ? "Choose genre and rating range to narrow the TV show results."
    : "Choose genre, release year, rating, and runtime to narrow the movie results.";

  return (
    <>
      <GeneratorWorkspace
        title={generator.title}
        description={generator.description}
        provider={
          <ProviderBadge
            href="https://www.themoviedb.org/"
            image="/tmdb-logo.svg"
            width={150}
            height={20}
            alt="Data provided by The Movie Database"
            className="bg-white/[0.08] hover:bg-white/[0.12]"
          />
        }
        hero={{
          backgroundImage: "/movie-tv-generator-background.webp",
          overlayClassName:
            "bg-gradient-to-r from-black via-black/80 to-black/55",
        }}
        panel={{
          title: panelTitle,
          description: panelDescription,
        }}
      >
        <GeneratorControlsGrid>
          <GeneratorGenreField
            options={isSeries ? seriesGenresList : movieGenresList}
            onChange={handleGenresSelection}
            helpText={`Choose any genres. Search will show ${
              isSeries ? "TV shows" : "movies"
            } from any selected genre, not only ${
              isSeries ? "TV shows" : "movies"
            } that match every genre at once.`}
          />

          {!isSeries ? (
            <GeneratorYearRangeField
              id="releaseDateInput"
              onChange={handleReleaseDateSelection}
              disabledDate={(current) =>
                current && current.year() > currentYear
              }
              defaultPickerValue={[defaultDecade, defaultDecade]}
            />
          ) : null}

          <GeneratorRangeField
            label="User Score"
            marks={PERCENTAGE_MARKS}
            defaultValue={[0, 100]}
            onChange={handleUserScoreSelection}
            controlClassName={isSeries ? "mt-[24px]" : undefined}
          />

          {!isSeries ? (
            <GeneratorRangeField
              label="Runtime"
              max={330}
              min={30}
              marks={RUNTIME_MARKS}
              defaultValue={[30, 330]}
              onChange={setSelectedRuntime}
            />
          ) : null}
        </GeneratorControlsGrid>

        <GeneratorAction>
          <GeneratorButton
            onClick={handleGetMovieClick}
            disabled={isLoading}
            generatorId={generator.id}
          >
            {buttonText}
          </GeneratorButton>
        </GeneratorAction>
      </GeneratorWorkspace>

      <GeneratorAsyncState
        isLoading={isLoading}
        isEmpty={isEmpty}
        isError={isError}
        loadingText={`Searching for the best ${
          isSeries ? "TV show" : "movie"
        }...`}
        errorMessage={`We couldn't load a random ${
          isSeries ? "TV show" : "movie"
        } right now. Please try again.`}
      >
        {details ? (
          <>
            <Divider variant="line" className="hidden !my-2.5 lg:block" />
            <MovieTvResult
              details={details}
              isSeries={isSeries}
              generatorId={generator.id}
            />
          </>
        ) : null}
      </GeneratorAsyncState>
    </>
  );
}
