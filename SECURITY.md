# Security and privacy

## Report a vulnerability

Use a [private GitHub security advisory](https://github.com/sohamghugare7/vayu-ai/security/advisories/new). Include the version, OS, reproduction steps and likely impact. Never include API keys, private screenshots or recordings. Revoke exposed provider keys immediately.

## Desktop risk

A desktop agent can misread a request, target the wrong control or follow malicious instructions visible in an app or page. Vayu AI treats screen content and model output as untrusted data. It restricts model actions to a fixed vocabulary and checks proposed batches before execution. Those controls cannot establish that every action is safe.

Watch the agent, close private windows and use a separate desktop with sample data when testing. Choose **Every click and keystroke** for sensitive work. Stop cancels pending work but cannot undo input already delivered to another app.

## What leaves the computer

- Exact built-in commands run locally without a model call. Screenshots copied with the screenshot command replace clipboard contents, which clipboard managers or sync services may retain.
- Model tasks send the request, bounded conversation state and current screenshot to the provider or custom server you configure.
- Live conversations can continuously share microphone audio and screen frames until stopped.
- Windows and macOS packages transcribe speech locally by default. Linux can use your Whisper server or a compatible live model.
- A local model keeps model requests on the configured local server. Initial model and server downloads still contact their public hosts.
- Vayu AI has no account, analytics service or private telemetry backend.

Provider keys are encrypted with Electron system storage when available. Custom server URLs are stored in plain text, so do not put secrets in a URL. Remote custom servers require HTTPS; loopback and explicitly supported private-network HTTP receive a warning.

## Development and releases

Review dependency and workflow changes, including install hooks. Run `node scripts/check-lockfile.js`, `npm ci --ignore-scripts`, `npm test`, `npm run smoke` and `npm run audit:deps`. Packaging checks reject unexpected files and private key material.

Pin GitHub Actions to full commit SHAs. Do not run untrusted pull-request code with signing or publishing secrets. Release binaries are unsigned unless a release explicitly states otherwise. macOS notarization and Windows Authenticode signing are not currently claimed.

Packages disable RunAsNode, Node CLI inspection and NODE_OPTIONS, enforce embedded ASAR integrity, and load application code only from `app.asar`. Dependency source maps are excluded. REA verified those settings in the Windows release; this does not prove the application is secure.

See `docs/VERIFICATION.md` for tested behaviour and unresolved platform coverage.
