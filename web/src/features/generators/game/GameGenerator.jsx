"use client";

import { useState } from "react";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import gameGenres from "./data/gameGenres.json";
import { searchGame } from "./game.api";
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
import GameResult from "./GameResult";
import useGeneratorRequest from "@/features/generators/hooks/useGeneratorRequest";
import { Divider } from "@/shared/components/ui";
import {
  DATE_FORMAT,
  PERCENTAGE_MARKS,
} from "@/features/generators/constants/filterPresets";

dayjs.extend(customParseFormat);

const DEFAULT_MIN_DATE = "1971-01-01";

export default function GameGenerator({ generator }) {
  const lastDayOfYear = dayjs().endOf("year");
  const previousMonthDate = dayjs().subtract(1, "month").format(DATE_FORMAT);

  const [gameInfo, setGameInfo] = useState(null);
  const { isLoading, isEmpty, isError, markEmpty, run } = useGeneratorRequest();

  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedReleaseDate, setSelectedReleaseDate] = useState([]);
  const [selectedUserScore, setSelectedUserScore] = useState([0, 100]);
  const [selectedCriticsScore, setSelectedCriticsScore] = useState([0, 100]);

  const handleReleaseDateSelection = (value) => {
    if (!value) {
      setSelectedReleaseDate([]);
      return;
    }

    const [startDate, endDate] = value;

    const normalizedStartDate = startDate
      ? dayjs(startDate).startOf("year").format(DATE_FORMAT)
      : DEFAULT_MIN_DATE;

    const normalizedEndDate = endDate
      ? dayjs(endDate).endOf("year").format(DATE_FORMAT)
      : previousMonthDate;

    setSelectedReleaseDate([
      dayjs(normalizedStartDate).unix(),
      dayjs(normalizedEndDate).unix(),
    ]);
  };

  const generateRandomGame = async () => {
    await run(async () => {
      const data = await searchGame(
        selectedGenres,
        selectedReleaseDate,
        selectedUserScore,
        selectedCriticsScore,
      );

      if (data.length) {
        setGameInfo(data[0]);
      } else {
        setGameInfo(null);
        markEmpty();
      }
    });
  };

  return (
    <>
      <GeneratorWorkspace
        title={generator.title}
        description={generator.description}
        provider={
          <ProviderBadge
            href="https://www.igdb.com/"
            image="/igdb-logo.png"
            width={90}
            height={22}
            alt="Data provided by IGDB"
            className="bg-[#9147ff]/45 hover:bg-[#9147ff]/65"
          />
        }
        hero={{
          backgroundImage: "/game-generator-background.webp",
          overlayClassName:
            "bg-gradient-to-r from-black via-black/80 to-black/55",
        }}
        panel={{
          title: "Choose game filters",
          description:
            "Choose genres, release years, and score ranges to narrow the game results.",
        }}
      >
        <GeneratorControlsGrid>
          <GeneratorGenreField
            options={gameGenres}
            onChange={setSelectedGenres}
            helpText="Choose any genres. Search will show games from any selected genre, not only games that match every genre at once."
          />

          <GeneratorYearRangeField
            id="releaseDatePicker"
            className="hidden md:block"
            onChange={handleReleaseDateSelection}
            minDate={dayjs(DEFAULT_MIN_DATE, DATE_FORMAT)}
            maxDate={lastDayOfYear}
          />

          <GeneratorRangeField
            label="User Score"
            marks={PERCENTAGE_MARKS}
            defaultValue={[0, 100]}
            onChange={setSelectedUserScore}
          />

          <GeneratorRangeField
            label="Critics Score"
            marks={PERCENTAGE_MARKS}
            defaultValue={[0, 100]}
            onChange={setSelectedCriticsScore}
          />
        </GeneratorControlsGrid>

        <GeneratorAction>
          <GeneratorButton
            onClick={generateRandomGame}
            disabled={isLoading}
            generatorId={generator.id}
          >
            Get a random game
          </GeneratorButton>
        </GeneratorAction>
      </GeneratorWorkspace>

      <GeneratorAsyncState
        isLoading={isLoading}
        isEmpty={isEmpty}
        isError={isError}
        loadingText="Searching for the best game..."
        errorMessage="We couldn't load a game right now. Please try again."
      >
        {gameInfo ? (
          <>
            <Divider variant="line" className="hidden !my-2.5 lg:block" />
            <GameResult gameInfo={gameInfo} />
          </>
        ) : null}
      </GeneratorAsyncState>
    </>
  );
}
