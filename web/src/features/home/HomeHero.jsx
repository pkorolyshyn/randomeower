"use client";

import Image from "next/image";
import { PrimaryButton } from "@/shared/components/ui";
import { siteConfig } from "@/config/site";

export default function HomeHero() {
  const scrollToPagesPreview = () => {
    document.getElementById("pages-preview")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <section className="w-full bg-black text-white">
        <div className="mx-auto px-6 py-12 md:flex md:items-center md:justify-between md:gap-16 md:px-10 md:py-20 lg:px-32 lg:py-24 2xl:px-40">
          <div className="md:w-[55%] md:translate-x-3 lg:translate-x-5">
            <h1 className="max-w-3xl text-[34px] font-bold leading-tight tracking-tight md:text-5xl">
              {siteConfig.name} - Your Random Adventure
            </h1>

            <div className="mt-4 h-px w-full max-w-[760px] bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500/10" />

            <div className="mt-8 flex items-center gap-5 md:block">
              <div className="w-[58%] md:w-auto">
                <p className="max-w-3xl text-base font-medium leading-8 text-slate-100 md:text-lg md:leading-8">
                  Meow, welcome to Randomeower, a playful home for random picks
                  across movies, TV shows, restaurants, games, websites, and
                  more.
                </p>

                <p className="mt-4 hidden max-w-3xl text-base font-medium leading-8 text-slate-100 md:block md:text-lg md:leading-8">
                  Pick a category, shuffle instantly, and discover something new
                  without another long search.
                </p>

                <PrimaryButton
                  onClick={scrollToPagesPreview}
                  className="mt-11 hidden !w-52 md:!flex"
                >
                  EXPLORE
                </PrimaryButton>
              </div>

              <div className="flex w-[42%] justify-end md:hidden">
                <Image
                  src={siteConfig.logoPath}
                  width={570}
                  height={570}
                  priority
                  sizes="42vw"
                  className="h-auto w-full max-w-[230px]"
                  alt="Randomeower cat mascot with dice and adventure backpack"
                />
              </div>
            </div>
          </div>

          <div className="hidden md:flex md:w-[45%] md:justify-center">
            <Image
              src={siteConfig.logoPath}
              width={570}
              height={570}
              priority
              sizes="(max-width: 1024px) 38vw, 500px"
              className="h-auto w-full max-w-[440px] object-contain md:translate-x-6 lg:max-w-[520px] lg:translate-x-10 2xl:translate-x-12"
              alt="Randomeower cat mascot with dice and adventure backpack"
            />
          </div>
        </div>
      </section>

      <div id="pages-preview" />
    </>
  );
}
