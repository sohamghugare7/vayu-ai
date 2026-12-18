# Vayu AI design

## Brand

- **Logo:** the supplied angular V mark in `assets/icon.svg`. Original source assets live in `brand/vayu-ai-logo-images/` and are not bundled into the app.
- **Vayu Cyan:** `#32BEFA`, used for the mark, primary actions, focus and selected states.
- **Vayu Navy:** `#060D21`, used for the canvas and primary surfaces.
- **Display and body font:** Manrope.
- **Technical labels and code:** IBM Plex Mono.

Neutral text, borders and operating-system status colours are supporting tokens, not additional brand colours. Do not introduce a second logo, stock photography, purple gradient, decorative glow or generated fake product screenshot.

## Interface

The app stays compact and subordinate to the person's desktop. Stop remains visible whenever work is active. Settings change one decision at a time. Approval appears in its own controlled surface, not in the command bar.

Use real headings, labels and buttons. Keyboard focus must be visible. Motion uses opacity and transforms and respects reduced-motion settings. Text and controls must remain usable at small sizes without horizontal overflow.

The React site uses the same mark, colours and fonts. Its signature interaction explains local versus model routing with real product rules. It does not simulate desktop actions or display invented telemetry.
