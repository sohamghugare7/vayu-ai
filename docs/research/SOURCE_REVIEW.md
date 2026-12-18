# Source review

Four repositories were cloned on 18 December 2026 and recursively inventoried. `source-inventory.json` records every file outside `.git` and installed `node_modules`, with byte length and SHA-256. Hashing proves coverage of the inventory, not semantic review or runtime correctness of every line.

| Repository | Commit | Files | Role in the decision |
| --- | --- | ---: | --- |
| Steelman-Labs/dexter | `4ae13201211fb2ac680aef82701916a2ed51f4e5` | 246 | Pointer-model client/server split, session locking, batch hold on failure, physical-user takeover and platform adapters. Apache 2.0. |
| saadkamal/opensky | `e94a0f1e2f2aa6c7d9f093c74700654db13e12df` | 566 | Complete Electron desktop app, local commands, provider routing, approvals, native guards, voice, packaging and offline tests. MIT. Selected as the attributed base. |
| walidboulanouar/freefall | `67d375713405aab12cea4bc5eadab121d822af71` | 770 | Planner/decider separation, streaming action gate, dry-run and background modes, continuous capture, privacy disclosures and MCP design. MIT. Reference only. |
| lymvista/DeskDive | `75aff0b9a1c6b59b391aae12839881ed974a10f8` | 238 | Native Rust execution, MCP tool boundary, stale-coordinate envelopes, local confirmation and emergency stop. MIT OR Apache 2.0. Reference only. |

## Five-lens synthesis

- **Practitioner:** a working setup, stop control, clear permissions and packaging matter more than another planner abstraction. OpenSky had the most complete immediately testable desktop surface.
- **Academic:** no controlled comparative study was supplied by these repositories. Their benchmarks use different tasks, hardware and measurement boundaries, so Vayu AI makes no performance ranking claim.
- **Skeptic / security:** screenshots and model outputs are untrusted. Allowlisted actions, fail-closed validation, physical approval and cancellation are required. A test suite does not prove safety against every malicious page.
- **Economist:** one maintained runtime is cheaper to audit and repair than four stitched runtimes. Model choice preserves free local and paid hosted routes without a Vayu AI backend.
- **Historian:** desktop agents repeatedly commoditize screenshot loops while durable value remains in OS integration, permission handling, packaging and user trust.

**Missing sixth lens: the person whose desktop is being controlled.** Consent, interruption, privacy disclosure and recoverability are product requirements, not optional safety copy.

## Reverse-engineering evidence

REA statically analyzed OpenSky's `app/` tree and retained parent Evidence `ev_f4ea5e58452efe423d1a22c3014014fa982af00b7638fc16e014dc8fd04c8789`: 96 relevant files and 88 parsed JavaScript files in a structure-only graph. The graph explicitly remained partial and was not treated as runtime proof. Rachana's Electron workflow independently analyzed the same tree; its broad result was clipped by the gateway, so conclusions rely on source review and tests rather than the clipped output.

REA also parsed two Windows shortcut artifacts (`ev_4d824ce54e640fa1dae62644c20f5c0cc02b6b54015012481c60c1832dfe7b7c`, `ev_bb7ab668bc0f26769c7ee7a9229a9193527a0752c4fa12707c13e1d6844a42c2`) to identify the missing logo's prior path. The logo was subsequently restored by the user and moved into `brand/`.

## Decision

Use OpenSky's MIT source with attribution. Keep the other projects as references for later native and pointer-model work. Do not copy their benchmark claims, branding or code into this release.
