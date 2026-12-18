# Architecture

Vayu AI uses one desktop runtime rather than combining four independent agent stacks.

1. **Input:** the Electron bar accepts typed requests or speech. Supported Windows and macOS packages transcribe speech locally.
2. **Local route:** exact commands, numbered selections and workflows run without a model. App launching uses fixed allowlists, not model-written shell commands.
3. **Model route:** other requests go to the selected provider with a current screenshot and bounded conversation state. Custom gateways have URL and redirect restrictions.
4. **Validation:** every proposed batch is checked before its first action. Only the declared desktop action vocabulary is accepted.
5. **Approval and guard:** sensitive actions use local human approval. The guard rechecks focus, target identity and visible pixels. Stop and user takeover cancel pending work.
6. **Feedback:** the app observes the result before continuing. It does not claim that an action worked merely because input was sent.

The React site in `web/` is a separate static presentation project in the same repository. It has no backend, analytics, fake download telemetry or desktop permissions.

See `docs/research/SOURCE_REVIEW.md` for the design lessons drawn from Dexter, Freefall and DeskDive, and `NOTICE` for the OpenSky source attribution.
