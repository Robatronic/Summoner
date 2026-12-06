# Summoner development handoff

## Completed

- Refactored the root and TypeScript agent instructions and moved project requirements, architecture, platform support, and development conventions into `docs/`. Formatting is defined in the root `.editorconfig`.
- Set up the private npm workspace in `summoner-ts/` with a lockfile, shared strict TypeScript configuration, and a private Node.js ESM package at `apps/agent/`. The agent prints a startup message and exits.
- Added Vitest and one agent startup smoke test. Defined the [process adapter interface](../summoner-ts/apps/agent/src/process-adapter.ts) and supporting types. Adapter implementations are pending.
- Renamed the Python placeholder directory to `summoner-py/`. The Python implementation remains planned.

## Architectural decisions

- The local agent manages processes independently of the central management server. The planned web portal uses documented backend interfaces. A versioned, language-independent protocol is intended to support TypeScript and a future Python implementation. See [architecture](architecture.md).
- The adapter contract distinguishes observed lifecycle state, manager-owned desired state, and connection state. Optional methods expose supported capabilities, and console I/O carries raw bytes. See [subsystem design](typescript-subsystems.md#process-adapters).
- Windows, Linux, and macOS are development and production targets. Platform-specific behavior belongs behind adapters. See [platform support](platform-support.md).

## Outstanding tasks and open issues

- The simulated adapter and lifecycle tests are next. Native process management and cross-platform verification follow, then console handling, procServ integration, networking, the management server, and the web portal. See [development priorities](typescript-development.md#initial-development-priorities).
- Vue 3 versus React and the native platform mechanisms are still open. The original cross-platform testing instruction also contains an unfinished line. See [open decisions](design-decisions.md).
- Current automated coverage is limited to the startup smoke test. Linux and macOS were outside this verification run.

## Test and build status

Verified from `summoner-ts/` on Windows with Node.js 24.22.1 and npm 11.19.1.

| Check | Result |
| --- | --- |
| `npm ci --offline --ignore-scripts --no-audit --no-fund` | Passed using the local npm cache |
| `npm run typecheck` | Passed for the root and agent |
| `npm test` | One Vitest test passed |
| `npm run build` | Passed for the root and agent |
| `npm start --workspace @summoner/agent` | Printed the startup message and exited successfully |

## Recommended next steps

Read the [root instructions](../AGENTS.md), [TypeScript instructions](../summoner-ts/AGENTS.md), and [adapter design](typescript-subsystems.md#process-adapters). Implement a simulated adapter against the existing contract and add deterministic tests for lifecycle transitions, capability reporting, and cleanup. Run the workspace type check, tests, and build before moving on to native process management.
