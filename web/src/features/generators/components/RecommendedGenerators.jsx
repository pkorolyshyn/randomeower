"use client";

import { usePathname } from "next/navigation";
import { recommendedGenerators } from "@/features/generators/catalog/generatorCatalog";
import GeneratorCard from "@/features/generators/catalog/GeneratorCard";

export default function RecommendedGenerators() {
  const pathname = usePathname();

  const visibleGenerators = recommendedGenerators
    .filter((generator) => generator.path !== pathname)
    .slice(0, 6);

  return (
    <section className="my-8 md:my-12">
      <div className="mb-6 text-center md:mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-black md:text-3xl">
          Explore More Generators
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-7 text-slate-600 md:text-base">
          Try another quick random picker when you want a new idea without
          searching manually.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {visibleGenerators.map((generator) => (
          <GeneratorCard key={generator.id} generator={generator} />
        ))}
      </div>
    </section>
  );
}
