# Generator status

Everything required to produce the public generator status page lives here.

- `reporter.js` records the Playwright result for every generator.
- `build-page.js` validates the report and prepares the deployable page.
- `page/` contains the static page source.
- `report/` and `dist/` are generated locally and ignored by Git.

Run the production checks with `GENERATOR_STATUS_REPORT=true`, then run
`npm run status:build` from the Playwright workspace.
