# Contributing

Start with an issue describing the desktop, Vayu AI version, exact request and expected result. Use synthetic examples, not private screenshots or credentials.

## Setup

Use Node.js 24 and npm.

```sh
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm test
npm run smoke
```

Run the app with `npm start`. For packaged local speech and model services, install Git, CMake and a C++ toolchain, then run `npm run servers` before packaging.

## Change rules

- Keep diffs focused and add a regression test for each fixed defect.
- Preserve the fixed action vocabulary, approval gates, target checks, Stop and credential isolation.
- Treat model replies and screen content as untrusted input.
- Do not add arbitrary shell execution, hidden telemetry or provider fallback.
- Use the supplied Vayu AI logo and the two brand colours and fonts documented in `DESIGN.md`.
- Keep copy factual. Name untested platforms and limitations in `docs/VERIFICATION.md`.
- Preserve OpenSky attribution in `LICENSE` and `NOTICE`.

For the landing page, run `npm run build` and `npm test` inside `web/`. Browser checks cover desktop and mobile overflow, the interactive request router, links and console errors. Inspect the screenshots before deploying.

A green test run is evidence for the covered behaviour only. It is not permission to claim zero errors or universal desktop support.
