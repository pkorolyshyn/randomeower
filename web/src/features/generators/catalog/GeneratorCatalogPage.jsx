import GeneratorCard from "./GeneratorCard";
import { catalogGenerators, generatorGroups } from "./generatorCatalog";
import { DecorativeSurface } from "@/shared/components/ui";

const categoryDescriptions = {
  entertainment:
    "Pick something to watch or play when you want a quick suggestion instead of another long search.",
  discovery:
    "Find places, websites, countries, and creative prompts when you want a fresh direction.",
  tools:
    "Create useful random values for design, development, testing, mock data, and everyday tasks.",
  names:
    "Generate names for characters, teams, job titles, examples, games, stories, and prototypes.",
};

const catalogGroups = generatorGroups
  .map((group) => ({
    ...group,
    description: categoryDescriptions[group.id],
    generators: catalogGenerators.filter(
      (generator) => generator.category === group.id,
    ),
  }))
  .filter((group) => group.generators.length > 0);

export default function GeneratorCatalogPage() {
  return (
    <main className="bg-slate-50">
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }
        }
      `}</style>

      <section className="px-4 py-8 md:px-6 lg:px-52 lg:py-12">
        <DecorativeSurface className="px-5 py-8 md:px-10 md:py-10">
          <div className="relative mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-black tracking-tight text-black md:text-5xl">
              All Random Generators
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm font-semibold leading-7 text-slate-600 md:text-base">
              Browse every Randomeower generator by category. Pick a movie,
              game, restaurant, website, color, name, UUID, IP address,
              password, and more from one clean collection.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {catalogGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 no-underline transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-300/25"
                >
                  {group.title}
                </a>
              ))}
            </div>
          </div>
        </DecorativeSurface>
      </section>

      <div className="space-y-12 px-4 pb-14 md:px-6 lg:px-52 lg:pb-20">
        {catalogGroups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <div className="mb-5 flex flex-col gap-4 md:mb-7 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-tight text-black md:text-3xl">
                  {group.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-7 text-slate-600 md:text-base">
                  {group.description}
                </p>
              </div>

              <span className="inline-flex w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-500">
                {group.generators.length}{" "}
                {group.generators.length === 1 ? "generator" : "generators"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {group.generators.map((generator) => (
                <GeneratorCard
                  key={generator.id}
                  generator={generator}
                  showDescription
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
