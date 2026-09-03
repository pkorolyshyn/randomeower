const textResult = (testId) => ({ testId, kind: "text" });
const sourceResult = (testId, attribute = "src") => ({
  testId,
  kind: "source",
  attribute,
});

const valueGenerator = (id, name, path) => ({
  id,
  name,
  path,
  expectResultChange: true,
  results: [textResult(`${id}-result-value`)],
});

export const generators = Object.freeze([
  {
    id: "movie",
    name: "Random Movie Generator",
    path: "/random-movie",
    results: [textResult("movie-result-title")],
  },
  {
    id: "tv-show",
    name: "Random TV Show Generator",
    path: "/random-tv-show",
    results: [textResult("tv-show-result-title")],
  },
  {
    id: "game",
    name: "Random Game Generator",
    path: "/random-game-generator",
    results: [textResult("game-result-title")],
  },
  {
    id: "website",
    name: "Random Website Generator",
    path: "/random-website",
    resultMode: "new-page",
    results: [],
  },
  // Temporarily disabled while Tripadvisor moves access to its new API.
  // {
  //   id: "restaurant",
  //   name: "Random Restaurant Generator",
  //   path: "/random-restaurant",
  //   results: [textResult("restaurant-result-title")],
  // },
  {
    id: "country",
    name: "Random Country Generator",
    path: "/random-country",
    results: [
      sourceResult("country-result-flag"),
      textResult("country-result-name"),
      sourceResult("country-result-map"),
    ],
  },
  {
    id: "things-to-draw",
    name: "Random Things to Draw Generator",
    path: "/random-things-to-draw",
    expectResultChange: true,
    results: [sourceResult("things-to-draw-result-image", "data-result-src")],
  },
  valueGenerator("color", "Random Color Generator", "/random-color"),
  valueGenerator(
    "password",
    "Random Password Generator",
    "/random-password-generator",
  ),
  {
    id: "phone-number",
    name: "Random Phone Number Generator",
    path: "/random-phone-number-generator",
    expectResultChange: true,
    results: [textResult("phone-number-result-values")],
  },
  valueGenerator("uuid", "Random UUID Generator", "/random-uuid-generator"),
  valueGenerator("ip", "Random IP Generator", "/random-ip-generator"),
  valueGenerator("name", "Random Name Generator", "/random-name-generator"),
  valueGenerator(
    "team-name",
    "Random Team Name Generator",
    "/random-team-name-generator",
  ),
  valueGenerator(
    "job-title",
    "Random Job Title Generator",
    "/random-job-title-generator",
  ),
]);
