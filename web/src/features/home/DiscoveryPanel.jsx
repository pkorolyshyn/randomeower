"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PrimaryButton } from "@/shared/components/ui";
import { generators } from "@/features/generators/catalog/generatorCatalog";
import { infoRoutes } from "@/config/routes";

const generatorPaths = generators.map(({ path }) => path);

export default function DiscoveryPanel() {
  const router = useRouter();

  const openRandomGenerator = () => {
    const randomIndex = Math.floor(Math.random() * generatorPaths.length);
    router.push(generatorPaths[randomIndex] || infoRoutes.generators);
  };

  return (
    <section className="px-4 pb-10 pt-2 md:px-6 lg:px-52 lg:pb-16">
      <div className="relative overflow-hidden rounded-[28px] bg-black px-6 py-7 text-white shadow-[0_24px_70px_rgba(15,23,42,0.18)] md:rounded-40 md:px-10 md:py-9">
        <div
          className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-orange-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -bottom-28 right-10 h-56 w-56 rounded-full bg-orange-300/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="text-[23px] font-bold leading-[1.16] tracking-tight text-white md:text-[30px]">
              Skip the scroll. Try something random.
            </h2>

            <p className="mx-auto mt-3 max-w-[460px] text-sm font-medium leading-6 text-slate-300 md:mx-0 md:max-w-2xl md:text-base md:leading-7">
              Open a random generator, or browse the full collection and choose
              your own.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
            <PrimaryButton
              type="button"
              onClick={openRandomGenerator}
              className="!w-full sm:!w-48"
            >
              Surprise me
            </PrimaryButton>

            <Link
              href={infoRoutes.generators}
              className="inline-flex h-[54px] w-full items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-7 text-base font-bold text-white shadow-[0_16px_35px_rgba(0,0,0,0.18)] transition duration-300 hover:border-orange-300/60 hover:bg-white/[0.1] hover:text-orange-200 sm:w-48"
            >
              All generators
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
