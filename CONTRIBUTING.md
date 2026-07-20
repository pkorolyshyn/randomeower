# Contributing to Randomeower

Thanks for your interest in making Randomeower better! Bug reports, generator ideas, and pull requests are all welcome.

## Getting set up

```bash
git clone https://github.com/pkorolyshyn/randomeower.git
cd randomeower
npm install
npm run web:dev
```

That starts the frontend at `http://localhost:3000`. Data-backed generators use
the hosted Randomeower backend; this is intended for personal development and
evaluation, not as a public or commercial API. See the
[hosted API policy](THIRD_PARTY_NOTICES.md#hosted-api-policy).

## Before you open a PR

- **Lint:** `npm run lint` must pass for all workspaces.
- **Test:** `npm run test` must pass; add or update tests when changing behavior. The pull-request workflow lints and tests the web and API workspaces, checks web formatting, and creates a production web build.
- **Browser checks:** for generator UI changes, run `npm run test:e2e` with the local web app already running.
- **Format:** run `npm run format -w web` (Prettier) on frontend changes.
- **Keep the boundaries:** ESLint enforces the architecture - `shared` can't import from `features`, features can't import from the `app` layer, and generator-shared components can't depend on a concrete generator. If a rule fires, restructure rather than disable it.
- **Match the surrounding style:** plain JavaScript (no TypeScript), functional React components, Tailwind for styling with Ant Design for complex inputs.
- **Small, focused PRs** are much easier to review than broad ones.

Playwright is intentionally separate from pull-request CI. Its production
health checks run daily or on demand through the Playwright workflow.

## Adding a new generator

The step-by-step guide lives in the [root README](README.md#-adding-a-generator). In short: register it in the generator catalog, build the feature folder, add a route page. If it needs server-side data, add a validated route in the `api` workspace as well (see the [internal API reference](README.md#-internal-api-reference)).

## Ideas to implement

- Add new generators:
  - Random Gift Generator
  - Random Recipe Generator
  - Random Book Generator
  - Random Activity Generator
- Add excluded-genre filters to the movie, TV show, and game generators alongside the existing included-genre filters.
- Add a platform filter to the Random Game Generator.

## Reporting bugs & suggesting ideas

Open a [GitHub issue](https://github.com/pkorolyshyn/randomeower/issues/new/choose) for bugs, improvements, and generator ideas. For questions and other ways to get in touch, see [SUPPORT.md](SUPPORT.md).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
