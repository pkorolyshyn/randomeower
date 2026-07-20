"use client";

import { useState } from "react";
import clsx from "clsx";
import { Image as AntdImage } from "antd";
import Image from "next/image";
import { getRelatedGameWebsites } from "./gameWebsiteLinks";
import { ScoreChart } from "@/shared/components/score";
import { formatDate } from "@/shared/utils/displayFormatters";
import { Divider } from "@/shared/components/ui";

const DESCRIPTION_LIMIT = 600;

function getTrimmedText(text) {
  if (!text || text.length <= DESCRIPTION_LIMIT) {
    return text || "";
  }

  let trimmedText = text.slice(0, DESCRIPTION_LIMIT);
  const lastSpaceIndex = trimmedText.lastIndexOf(" ");

  if (lastSpaceIndex > 0) {
    trimmedText = trimmedText.slice(0, lastSpaceIndex);
  }

  return `${trimmedText}...`;
}

function RelatedWebsites({ websites }) {
  const relatedWebsites = getRelatedGameWebsites(websites);

  if (!relatedWebsites.length) {
    return null;
  }

  return (
    <div className="mt-3.5 grid grid-cols-[repeat(auto-fill,minmax(130px,auto))] md:grid-cols-[repeat(auto-fill,minmax(170px,auto))]">
      {relatedWebsites.map((website) => (
        <a
          key={website.type}
          href={website.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-5 mr-5 flex items-center text-slate-300 duration-300 hover:text-white hover:underline"
        >
          <Image
            src={website.icon}
            width={27}
            height={27}
            alt={`${website.name} logo`}
            className="mr-2"
          />

          <div>{website.name}</div>
        </a>
      ))}
    </div>
  );
}

function GameDescription({ gameInfo }) {
  const [fullTextIsShown, setFullTextIsShown] = useState(false);
  const summary = gameInfo?.summary || "";
  const shouldShowToggle = summary.length > DESCRIPTION_LIMIT;

  return (
    <div className="leading-relaxed text-slate-300 [&_b]:font-semibold [&_b]:text-slate-100 [&_i]:text-slate-400">
      <div className={clsx("mb-2.5", { hidden: !gameInfo?.genres })}>
        <b>Genres: </b>
        <i>{gameInfo?.genres?.map((genre) => genre.name).join(", ")}</i>
      </div>

      <div className={clsx("mb-2.5", { hidden: !gameInfo?.platforms })}>
        <b>Platforms: </b>
        <i>
          {gameInfo?.platforms?.map((platform) => platform.name).join(", ")}
        </i>
      </div>

      <div className="whitespace-pre-wrap">
        {fullTextIsShown ? summary : getTrimmedText(summary)}
      </div>

      {shouldShowToggle ? (
        <button
          className="block font-semibold text-[#a78bfa] duration-300 hover:text-[#c4b5fd]"
          onClick={() => setFullTextIsShown((value) => !value)}
        >
          {fullTextIsShown ? "Read Less" : "Read More"}
        </button>
      ) : null}

      <Divider variant="line" className="!my-2.5 !border-white/10" />

      <RelatedWebsites websites={gameInfo?.websites} />
    </div>
  );
}

function GameScore({ title, score, count, label }) {
  return (
    <div className="flex flex-col items-center text-center text-slate-400 [&_b]:text-slate-100">
      <div className="mb-4 text-lg font-bold tracking-tight text-slate-100">
        {title}
      </div>

      <ScoreChart
        score={score}
        size="110px"
        borderSize="10px"
        background="#0c0e14"
        className="!border-[20px] !border-[#20232e] !text-4xl !font-medium !text-white !shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_14px_36px_rgba(0,0,0,0.45)]"
        textClassName="mb-1 ml-1.5"
      />

      {score ? (
        <div className="mt-4">
          Based on <b>{count}</b> {label} review{count === 1 ? "" : "s"}
        </div>
      ) : (
        <div className="mt-4">Need more votes</div>
      )}
    </div>
  );
}

function GameScores({ gameInfo, usersRating, criticsRating, className }) {
  return (
    <div className={className}>
      <GameScore
        title="Players score"
        score={usersRating}
        count={gameInfo.rating_count}
        label="player"
      />
      <Divider variant="line" className="!my-4 !border-white/10" />
      <GameScore
        title="Critics score"
        score={criticsRating}
        count={gameInfo.aggregated_rating_count}
        label="critic"
      />
    </div>
  );
}

export default function GameResult({ gameInfo }) {
  const usersRating = Math.trunc(gameInfo?.rating || 0);
  const criticsRating = Math.trunc(gameInfo?.aggregated_rating || 0);

  const formattedDate = formatDate(gameInfo?.first_release_date * 1000, {
    fallback: "Unknown release date",
    format: { year: "numeric", month: "long", day: "numeric" },
  });

  const coverImageId = gameInfo?.cover?.image_id;

  return (
    <>
      <div className="flex items-center justify-center bg-gradient-to-br from-[#11131b] via-[#090b10] to-[#050608] px-6 text-slate-200 md:px-28 md:pb-4 md:pt-4">
        <div
          className={clsx("hidden [&_.ant-image-mask]:rounded-xl", {
            "!block !min-w-[100px] rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10 lg:!min-w-[300px]":
              coverImageId,
          })}
        >
          {coverImageId ? (
            <AntdImage
              className="self-center rounded-xl !h-[150px] lg:self-auto lg:!h-[450px]"
              src={`https://images.igdb.com/igdb/image/upload/t_cover_big/${coverImageId}.png`}
              alt={`${gameInfo.name} cover`}
            />
          ) : null}
        </div>

        <div className="border-solid border-r-white/10 p-4 md:p-8 lg:w-6/12 lg:border-r">
          <div
            data-testid="game-result-title"
            className="text-3xl font-bold tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.4)] lg:text-5xl"
          >
            {gameInfo.name}
          </div>

          <div className="text-xl text-slate-400 md:text-2xl">
            {formattedDate}
          </div>

          <Divider variant="line" className="!my-2.5 !border-white/10" />

          <div className="hidden lg:block">
            <GameDescription gameInfo={gameInfo} />
          </div>
        </div>

        <GameScores
          gameInfo={gameInfo}
          usersRating={usersRating}
          criticsRating={criticsRating}
          className="hidden p-8 lg:block"
        />
      </div>

      <div className="block bg-[#08090d] px-6 pt-4 lg:hidden">
        <GameDescription gameInfo={gameInfo} />
      </div>

      <Divider
        variant="line"
        className="!mt-0 block !border-white/10 bg-[#08090d] shadow-[0_2rem_0_#08090d] md:hidden"
      />

      <GameScores
        gameInfo={gameInfo}
        usersRating={usersRating}
        criticsRating={criticsRating}
        className="mb-4 flex justify-center gap-4 bg-[#08090d] px-6 text-slate-200 shadow-[0_1rem_0_#08090d] lg:hidden"
      />

      <div
        className={clsx(
          "m-0 grid gap-1 border-t border-white/10 bg-[#030405] px-2 py-2 md:grid-cols-[1fr_1fr_1fr] md:gap-2 md:px-10 md:py-4",
          {
            "!grid-cols-[1fr_1fr]": gameInfo?.screenshots?.length === 2,
            hidden: !gameInfo?.screenshots || gameInfo.screenshots.length < 2,
          },
        )}
      >
        <AntdImage.PreviewGroup>
          {gameInfo?.screenshots
            ?.slice(0, gameInfo.screenshots.length > 2 ? 3 : 2)
            .map((screenshot) => (
              <AntdImage
                key={screenshot.image_id}
                src={`https://images.igdb.com/igdb/image/upload/t_original/${screenshot.image_id}.webp`}
                alt={`${gameInfo.name} screenshot`}
              />
            ))}
        </AntdImage.PreviewGroup>
      </div>
    </>
  );
}
