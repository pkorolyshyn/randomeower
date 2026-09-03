import Image from "next/image";
import Link from "next/link";
import { getGenerator } from "@/features/generators/catalog/generatorCatalog";
import { PrimaryButton } from "@/shared/components/ui";

const featuredGeneratorContent = [
  {
    id: "movie",
    title: "Random Movie Generator",
    description:
      "Find a movie worth watching without scrolling through the same watchlists again.",
    highlights: [
      "Quick movie picks",
      "~1,000,000 movies",
      "Popular and lesser-known titles",
    ],
    cta: "Get a Movie",
    imageFirst: false,
    imageClassName: "max-w-[92%] max-h-[92%]",
  },
  // Temporarily hidden while Tripadvisor moves access to its new API.
  // {
  //   id: "restaurant",
  //   title: "Random Restaurant Generator",
  //   description:
  //     "Find a nearby restaurant idea when you want somewhere different to eat.",
  //   highlights: [
  //     "Nearby restaurant ideas",
  //     "~1,400,000 restaurants",
  //     "Good for quick plans",
  //   ],
  //   cta: "Find a Restaurant",
  //   imageFirst: true,
  //   imageClassName: "max-w-[94%] max-h-[94%]",
  // },
  {
    id: "tv-show",
    title: "Random TV Show Generator",
    description:
      "Find a series to start without going back through the same recommendations.",
    highlights: [
      "Quick TV show picks",
      "Multiple genres",
      "Popular and lesser-known series",
    ],
    cta: "Get a TV Show",
    imageFirst: false,
    imageClassName: "max-w-[88%] max-h-[88%]",
  },
  {
    id: "website",
    title: "Random Website Generator",
    description: "Open a random website when you want something new to browse.",
    highlights: [
      "Unexpected websites",
      "Useful for quick breaks",
      "Millions of websites",
    ],
    cta: "Discover a Website",
    imageFirst: true,
    imageClassName: "max-w-[92%] max-h-[92%]",
  },
  {
    id: "game",
    title: "Random Game Generator",
    description:
      "Find a game idea quickly, from well-known titles to something you might have missed.",
    highlights: [
      "Games across genres",
      "~400,000 games",
      "New and classic titles",
    ],
    cta: "Find a Game",
    imageFirst: false,
    imageClassName: "max-w-[92%] max-h-[92%]",
  },
];

const featuredGenerators = featuredGeneratorContent.map((content) => {
  const generator = getGenerator(content.id);

  return {
    ...content,
    href: generator.path,
    image: generator.thumbnail,
    alt: generator.imageAlt,
  };
});

const discoveryBenefits = [
  {
    title: "No account needed",
    description:
      "Open a generator and use it right away. No sign-up wall, no unnecessary steps.",
  },
  {
    title: "One-click results",
    description:
      "Made for moments when you want a quick answer, idea, or surprise without searching manually.",
  },
  {
    title: "Built for discovery",
    description:
      "Movies, restaurants, games, websites, TV shows, and more random picks in one place.",
  },
];

export default function FeaturedGenerators() {
  return (
    <section className="py-6 md:px-2 lg:px-52 lg:py-12">
      <section className="mb-8 rounded-sm bg-black px-6 py-7 text-white shadow-custom md:mb-12 md:rounded-40 md:px-10 md:py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {discoveryBenefits.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.09] md:min-h-[190px] md:p-8"
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-orange-400" />

              <h3 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 text-base leading-7 text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-4 md:space-y-10">
        {featuredGenerators.map((generator, index) => {
          const alignRight = generator.imageFirst;

          return (
            <article
              key={generator.href}
              className="overflow-hidden rounded-sm border border-slate-200 bg-white p-5 shadow-custom transition duration-300 hover:-translate-y-1 hover:shadow-2xl md:rounded-40 md:px-12 md:py-7"
            >
              <div
                className={`flex flex-col gap-6 md:items-center md:gap-10 ${
                  generator.imageFirst ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="flex h-[260px] w-full items-center justify-center rounded-sm bg-white md:h-[300px] md:w-2/5 md:rounded-40">
                  <Image
                    src={generator.image}
                    width={1000}
                    height={700}
                    priority={index === 0}
                    sizes="(max-width: 768px) 100vw, 35vw"
                    className={`h-full w-full object-contain ${generator.imageClassName}`}
                    alt={generator.alt}
                  />
                </div>

                <div
                  className={`flex flex-col justify-center md:w-3/5 ${
                    alignRight ? "md:items-end md:text-right" : ""
                  }`}
                >
                  <h2 className="text-xl font-bold tracking-tight text-black md:text-3xl">
                    {generator.title}
                  </h2>

                  <div
                    className={`my-3 h-px w-full max-w-[420px] bg-slate-200 md:my-4 ${
                      alignRight ? "md:ml-auto" : ""
                    }`}
                  />

                  <p className="text-sm leading-7 text-slate-600 md:text-base">
                    {generator.description}
                  </p>

                  <ul className="mt-5 space-y-3">
                    {generator.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className={`flex items-start gap-3 text-sm font-semibold text-black md:text-[17px] ${
                          alignRight ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-orange-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <PrimaryButton
                    as={Link}
                    href={generator.href}
                    className="mt-7 md:w-56"
                  >
                    {generator.cta}
                  </PrimaryButton>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
