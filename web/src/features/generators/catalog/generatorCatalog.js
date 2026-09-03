import { siteConfig } from "@/config/site";

const createGenerator = (generator) =>
  Object.freeze({
    imageAlt: `${generator.title} on ${siteConfig.name}`,
    ...generator,
  });

const allGenerators = Object.freeze([
  createGenerator({
    id: "movie",
    name: "Random Movie",
    title: "Random Movie Generator",
    path: "/random-movie",
    category: "entertainment",
    description:
      "Find a movie worth watching without scrolling through the same watchlists again.",
    thumbnail: "/thumbnails/random-movie.webp",
    imageAlt: "Cat watching a movie with popcorn",
    applicationCategory: "EntertainmentApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 0,
    recommendedOrder: 0,
    navigationOrder: 0,
  }),
  createGenerator({
    id: "tv-show",
    name: "Random TV Show",
    title: "Random TV Show Generator",
    path: "/random-tv-show",
    category: "entertainment",
    description:
      "Find a series to start without going back through the same recommendations.",
    thumbnail: "/thumbnails/random-tv-show.webp",
    imageAlt: "Cat watching a TV show with popcorn",
    applicationCategory: "EntertainmentApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 5,
    recommendedOrder: 5,
    navigationOrder: 1,
  }),
  createGenerator({
    id: "game",
    name: "Random Game",
    title: "Random Game Generator",
    path: "/random-game-generator",
    category: "entertainment",
    description:
      "Find a game idea quickly, from well-known titles to something you might have missed.",
    thumbnail: "/thumbnails/random-game.webp",
    imageAlt: "Cat playing a video game",
    applicationCategory: "EntertainmentApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 2,
    recommendedOrder: 2,
    navigationOrder: 2,
  }),
  createGenerator({
    id: "website",
    name: "Random Website",
    title: "Random Website Generator",
    path: "/random-website",
    category: "discovery",
    description: "Open a random website when you want something new to browse.",
    thumbnail: "/thumbnails/random-website.webp",
    imageAlt: "Cat browsing websites on a computer",
    applicationCategory: "BrowserApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 6,
    recommendedOrder: 6,
    navigationOrder: 3,
  }),
  createGenerator({
    id: "restaurant",
    name: "Random Restaurant",
    title: "Random Restaurant Generator",
    path: "/random-restaurant",
    category: "discovery",
    description:
      "Find a nearby restaurant idea when you want somewhere different to eat.",
    thumbnail: "/thumbnails/random-restaurant.webp",
    imageAlt: "Cat eating at a restaurant",
    applicationCategory: "FoodEstablishmentReservationApplication",
    contentUpdated: "2026-07-08",
    // Temporarily hidden while Tripadvisor moves access to its new API.
    enabled: false,
    catalogOrder: 3,
    // recommendedOrder: 3,
    // navigationOrder: 4,
  }),
  createGenerator({
    id: "country",
    name: "Random Country",
    title: "Random Country Generator",
    path: "/random-country",
    category: "discovery",
    description:
      "Discover a random country for travel ideas, geography practice, or general curiosity.",
    thumbnail: "/thumbnails/random-country.webp",
    imageAlt: "Cat holding a map while traveling",
    applicationCategory: "EducationalApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 4,
    recommendedOrder: 3,
    navigationOrder: 4,
  }),
  createGenerator({
    id: "things-to-draw",
    name: "Random Things to Draw",
    title: "Random Things to Draw Generator",
    path: "/random-things-to-draw",
    category: "discovery",
    description:
      "Get a quick drawing prompt for sketching, warm-ups, or deciding what to draw next.",
    thumbnail: "/thumbnails/random-things-to-draw.webp",
    imageAlt: "Cat painting a landscape",
    applicationCategory: "DesignApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 1,
    recommendedOrder: 1,
  }),
  createGenerator({
    id: "color",
    name: "Random Color",
    title: "Random Color Generator",
    path: "/random-color",
    category: "tools",
    description:
      "Generate a random RGB and HEX color for design, testing, or quick inspiration.",
    thumbnail: "/thumbnails/random-color.webp",
    applicationCategory: "DesignApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 12,
    recommendedOrder: 4,
  }),
  createGenerator({
    id: "password",
    name: "Random Password",
    title: "Random Password Generator",
    path: "/random-password-generator",
    category: "tools",
    description:
      "Create random passwords for testing, demos, mock data, or quick examples.",
    thumbnail: "/thumbnails/random-password.webp",
    applicationCategory: "SecurityApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 9,
  }),
  createGenerator({
    id: "phone-number",
    name: "Random Phone Number",
    title: "Random Phone Number Generator",
    path: "/random-phone-number-generator",
    category: "tools",
    description:
      "Generate sample phone numbers by country for testing, mock data, and examples.",
    thumbnail: "/thumbnails/random-phone-number.webp",
    applicationCategory: "DeveloperApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 11,
  }),
  createGenerator({
    id: "uuid",
    name: "Random UUID",
    title: "Random UUID Generator",
    path: "/random-uuid-generator",
    category: "tools",
    description:
      "Create random UUID v4 values for development, testing, databases, and mock data.",
    thumbnail: "/thumbnails/random-uuid.webp",
    applicationCategory: "DeveloperApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 14,
  }),
  createGenerator({
    id: "ip",
    name: "Random IP",
    title: "Random IP Generator",
    path: "/random-ip-generator",
    category: "tools",
    description:
      "Generate random IPv4 addresses for testing, mock data, examples, and educational use.",
    thumbnail: "/thumbnails/random-ip.webp",
    applicationCategory: "DeveloperApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 13,
  }),
  createGenerator({
    id: "name",
    name: "Random Name",
    title: "Random Name Generator",
    path: "/random-name-generator",
    category: "names",
    description:
      "Generate names for characters, examples, mock data, baby name ideas, and creative projects.",
    thumbnail: "/thumbnails/random-name.webp",
    applicationCategory: "UtilitiesApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 7,
  }),
  createGenerator({
    id: "team-name",
    name: "Random Team Name",
    title: "Random Team Name Generator",
    path: "/random-team-name-generator",
    category: "names",
    description:
      "Create team names for sports, games, work groups, events, and creative projects.",
    thumbnail: "/thumbnails/random-team-name.webp",
    applicationCategory: "UtilitiesApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 10,
  }),
  createGenerator({
    id: "job-title",
    name: "Random Job Title",
    title: "Random Job Title Generator",
    path: "/random-job-title-generator",
    category: "names",
    description:
      "Create random job titles for writing, mock data, brainstorming, and quick naming ideas.",
    thumbnail: "/thumbnails/random-job-title.webp",
    applicationCategory: "UtilitiesApplication",
    contentUpdated: "2026-07-08",
    catalogOrder: 8,
  }),
]);

export const generators = Object.freeze(
  allGenerators.filter(({ enabled = true }) => enabled),
);

const generatorsById = new Map(
  allGenerators.map((generator) => [generator.id, generator]),
);

const generatorPaths = new Set(allGenerators.map(({ path }) => path));
const orderProperties = ["catalogOrder", "recommendedOrder", "navigationOrder"];

if (generatorsById.size !== allGenerators.length) {
  throw new Error("Generator IDs must be unique");
}

if (generatorPaths.size !== allGenerators.length) {
  throw new Error("Generator paths must be unique");
}

if (allGenerators.some(({ catalogOrder }) => !Number.isInteger(catalogOrder))) {
  throw new Error("Every generator must define its catalog order");
}

if (
  allGenerators.some(
    ({ contentUpdated }) =>
      !/^\d{4}-\d{2}-\d{2}$/.test(contentUpdated) ||
      Number.isNaN(Date.parse(`${contentUpdated}T00:00:00.000Z`)),
  )
) {
  throw new Error("Every generator must define a valid content update date");
}

for (const orderProperty of orderProperties) {
  const orderedGenerators = allGenerators.filter((generator) =>
    Number.isInteger(generator[orderProperty]),
  );
  const positions = new Set(
    orderedGenerators.map((generator) => generator[orderProperty]),
  );

  if (positions.size !== orderedGenerators.length) {
    throw new Error(`${orderProperty} values must be unique`);
  }
}

for (const generator of allGenerators) {
  if (Number.isInteger(generator.recommendedOrder) && !generator.thumbnail) {
    throw new Error(
      `Recommended generator ${generator.id} must provide a card image`,
    );
  }
}

export function getGenerator(id) {
  const generator = generatorsById.get(id);

  if (!generator) {
    throw new Error(`Unknown generator: ${id}`);
  }

  return generator;
}

export const generatorGroups = Object.freeze([
  { id: "entertainment", title: "Entertainment" },
  { id: "discovery", title: "Discovery" },
  { id: "tools", title: "Tools" },
  { id: "names", title: "Names" },
]);

const generatorGroupIds = new Set(generatorGroups.map(({ id }) => id));

for (const generator of allGenerators) {
  if (!generatorGroupIds.has(generator.category)) {
    throw new Error(`Unknown category for generator ${generator.id}`);
  }
}

function selectOrderedGenerators(orderProperty) {
  return Object.freeze(
    [...generators]
      .filter((generator) => Number.isInteger(generator[orderProperty]))
      .sort((first, second) => first[orderProperty] - second[orderProperty]),
  );
}

export const catalogGenerators = selectOrderedGenerators("catalogOrder");
export const recommendedGenerators =
  selectOrderedGenerators("recommendedOrder");
export const desktopNavigationGenerators =
  selectOrderedGenerators("navigationOrder");
