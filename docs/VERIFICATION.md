# Verification

Updated 18 December 2026.

## Verified on this Windows machine

- The original OpenSky baseline completed 723 tests: 721 passed, 0 failed, 2 skipped for platform-specific capabilities.
- Vayu AI completed 696 offline tests: 694 passed, 0 failed, 2 skipped for Linux-only capabilities on Windows.
- The Electron smoke test passed setup, approval isolation, settings layout, workflows, localization, synthetic voice handling, Stop and shutdown with synthetic screen data.
- The React landing page builds successfully with Vite. npm reported zero dependency vulnerabilities for both projects.
- The supplied Vayu AI SVG was converted into the application icon and is the only product brand asset used in the app and website.

## Packaging evidence

- GitHub Actions produced and published the macOS ARM64 DMG and ZIP, plus the Linux x64 AppImage and tar.gz.
- The Windows CI job compiled the app and produced a ZIP. Two NSIS installer attempts stopped on the same parser error, so this release ships the working Windows ZIP instead. NSIS is not claimed as supported for v0.1.0. Confirm the ZIP asset is visible in the release before calling it published.
- A local Windows package attempt initially stopped because CMake was unavailable. CMake was installed through winget. A working Visual C++ toolchain is also required for the bundled Whisper and llama.cpp servers. Source mode does not package those services.
- The Windows ZIP is not code-signed and the macOS app is not notarized. No such claim is made.
- REA's first shipped-package audit found unlocked Electron fuses and dependency source maps. The release was moved to draft. Packaging now disables RunAsNode, Node CLI inspection and NODE_OPTIONS, enables embedded ASAR integrity validation and OnlyLoadAppFromAsar, and excludes `*.map`. The hardened release must pass the same audit before publication.

## Not yet established here

- Physical mouse, keyboard, microphone and screen-capture behaviour across every Windows version.
- Signed or notarized installers.
- macOS and Linux builds or physical desktop behaviour on those operating systems.
- Live provider latency, output quality, cost, or benchmark superiority.
- Universal compatibility with every Linux compositor or display configuration.

A passing test suite reduces defects. It does not establish that a desktop agent is safe in every context or free of future errors. Check CI and release-specific verification before making a stronger claim.
