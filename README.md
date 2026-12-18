# Vayu AI

**A free, open-source voice and text desktop agent for Windows, macOS and Linux. Built in India by Soham Ghugare.**

Vayu AI opens apps, scrolls, clicks, types and points to controls. Use built-in commands without an account or connect ChatGPT, a local model, an API key, or an OpenAI-compatible server. It is an independent open-source alternative to OpenAI Skydive, with Windows as the primary desktop.

[Website](https://vayu-ai-peach.vercel.app) · [Releases](https://github.com/sohamghugare7/vayu-ai/releases) · [Security and privacy](#security-and-privacy) · [Verification](docs/VERIFICATION.md)

## Try it without an API key

1. Open Vayu AI and finish setup with **Decide later**.
2. Type `label Hello` and press Enter. Vayu AI draws a local label.
3. Type `open downloads` to open your Downloads folder.
4. Try `scroll down`, `show numbers`, or `point to the Search button`.

Built-in commands run locally. They do not need a model call, screenshot upload, account, or API key.

## What it does

- **Voice and text:** speak or type from a compact desktop bar. Windows and macOS packages include local speech transcription. Linux can use your Whisper server or a compatible live model.
- **Local commands:** open allowlisted apps and folders, scroll, use keyboard shortcuts, type, click, capture, record, label, and save short workflows.
- **Your model:** use ChatGPT through Codex, an on-device vision model on Windows or macOS, OpenAI, Google Gemini, OpenRouter, DeepSeek, Vercel AI Gateway, TrustedRouter, or your own OpenAI-compatible server.
- **Human control:** every proposed batch is validated before the first action. Sensitive actions can require one-time human approval. Stop cancels pending work from the bar or tray.
- **Target checks:** supported actions recheck the window, control, and visible target. A changed target stops the action instead of guessing.
- **No Vayu AI backend:** there is no Vayu AI account, analytics service, or private telemetry server.

## Platforms

| Platform | Current support |
| --- | --- |
| Windows x64 | Primary development target. UI Automation, custom pointer, voice, local model, NSIS and ZIP packaging. |
| macOS | Screen capture, Accessibility controls, voice, local model, DMG and ZIP packaging. Screen Recording, Accessibility and Microphone permissions are required for those features. |
| Linux x64 | X11 and supported Wayland desktops. Some features vary by compositor. Voice needs your Whisper setup or a compatible live model. AppImage and tar.gz packaging. |

Support is not identical across every desktop. Read [VERIFICATION.md](docs/VERIFICATION.md) for what was actually tested on this machine. Do not interpret a successful build as proof that every physical desktop action works on every OS.

## Run from source

Requirements: Node.js 24 and npm.

```sh
git clone https://github.com/sohamghugare7/vayu-ai.git
cd vayu-ai
node scripts/check-lockfile.js
npm ci --ignore-scripts
npm start
```

For packaged local speech and on-device model services, install Git, CMake and a C++ toolchain, then run:

```sh
npm run servers
npm run pack -- --publish never
```

Create installers for the current OS with `npm run dist`. Cross-platform release builds run in CI on their native operating systems.

### Checks

```sh
npm test           # offline logic and safety tests
npm run smoke      # Electron checks with synthetic screen data
npm run check      # formatting and offline tests
npm run audit:deps # dependency integrity and known advisories
```

The smoke test does not click your real desktop. Provider benchmarks are not claimed here.

## Security and privacy

Built-in commands stay local. A model task sends your request and a current screenshot to the provider you configure. A live conversation can continuously share microphone audio and screen frames until you stop it. Provider keys are encrypted with Electron's system storage when that storage is available.

A model can misread a request or follow malicious instructions visible on a page. Vayu AI treats screen content as data, not instructions, and restricts model actions to a fixed desktop action set. It cannot run arbitrary model-written shell commands. No approval system can catch every consequence. Close private windows, watch the agent, and choose **Every click and keystroke** for sensitive work.

Report vulnerabilities through [GitHub private security advisories](https://github.com/sohamghugare7/vayu-ai/security/advisories/new). Never include API keys or private screenshots in an issue.

## Project structure

```text
app/                 Electron main process, renderer, providers and desktop guard
assets/              Vayu AI SVG icon, generated icons and bundled fonts
bin/                 Command-line entry point
brand/               Original supplied logo assets, kept outside packaged app files
docs/                Architecture, research and verification records
packaging/           OS-specific support files
scripts/             Build, test and package verification
test/                Offline and platform test suites
web/                 React and Vite landing page
```

## Acknowledgements

Vayu AI 0.1.0 is an attributed derivative of [OpenSky 0.9.1](https://github.com/saadkamal/opensky), under the MIT license, based on upstream commit `e94a0f1e2f2aa6c7d9f093c74700654db13e12df`. The original copyright and license are retained in [LICENSE](LICENSE) and [NOTICE](NOTICE).

[Dexter](https://github.com/Steelman-Labs/dexter), [Freefall](https://github.com/walidboulanouar/freefall), and [DeskDive](https://github.com/lymvista/DeskDive) were studied as architectural references. Their runtimes are not bundled. See [the source review](docs/research/SOURCE_REVIEW.md).

Vayu AI is independent and is not affiliated with OpenAI. OpenAI Skydive, OpenAI, ChatGPT, and other product names belong to their respective owners.

## License

MIT. See [LICENSE](LICENSE). Third-party services, models, fonts and bundled tools retain their own licenses.
