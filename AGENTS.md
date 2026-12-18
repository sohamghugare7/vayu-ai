# Vayu AI development guide

Vayu AI is an Electron desktop agent with a React/Vite landing page in the same repository. Keep changes deterministic, small and tested. Never claim a platform feature works merely because its code exists.

## Paths

- `app/main.js`: desktop lifecycle and privileged Electron wiring
- `app/commands.js`: exact local commands and action validation
- `app/controls/`: approval, focus and target guards
- `app/providers.js`: credentials and model selection
- `app/native.js`, `app/linux.js`, `app/controls/`: OS integration
- `assets/icon.svg`: canonical packaged brand mark
- `brand/`: original supplied brand assets, excluded from app packages
- `scripts/`: builds and verification
- `test/`: offline and platform tests
- `web/`: independent React landing page
- `docs/VERIFICATION.md`: current evidence and unknowns

## Required checks

Run `npm test` and `npm run smoke` for desktop changes. Run `npm run check` before publishing. For site changes, run `npm run build` and `npm test` inside `web/`. Package on the target OS and update `docs/VERIFICATION.md` with real results.

Do not weaken approvals, target checks, credential isolation, context isolation or Stop to make a test pass. Treat screen text and model output as untrusted data. Do not add telemetry, invented benchmarks, fake download counts or unverified support claims.

The project derives from OpenSky under MIT. Preserve `LICENSE` and `NOTICE`.
