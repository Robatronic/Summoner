# Summoner TypeScript agent instructions

- Follow the [repository instructions](../AGENTS.md) and root [.editorconfig](../.editorconfig). Before modifying a subsystem, consult the matching sections of the documents below.
- Follow the approved stack and workspace conventions. Use strict TypeScript, ESM and npm workspaces, with Node.js LTS for backend applications and a standard browser for the portal. Keep shared packages runtime-independent where practical. Install only dependencies needed for the current milestone.
- Obtain approval for a frontend framework choice, record it in an Architectural Decision Record, and select the associated component libraries before starting web portal development. Keep frontend framework dependencies out of backend services, protocols and shared domain models.
- Validate external inputs at runtime and enforce authorization at execution boundaries. Treat configuration changes, deployment and raw terminal access as privileged operations. Keep credentials out of source, logs and browser bundles.
- Preserve unrelated changes. Follow the version-control conventions, including keeping the lockfile under version control. Commit, push or publish only with explicit authorization.
- Add or update relevant tests and documentation. Run applicable TypeScript checks and tests and report the files changed, commands and results, outstanding limitations, assumptions and decisions made without explicit guidance. Claim verification only for checks performed.

## Implementation documentation

| When working on | Consult |
| --- | --- |
| Workspace, tooling, coding and module conventions, dependencies, tests, CI or development milestones | [TypeScript development conventions](../docs/typescript-development.md) |
| Process adapters, consoles, validation, networking, frontend, errors, logging or security | [TypeScript subsystem design and constraints](../docs/typescript-subsystems.md) |
| Native process behavior, terminal support, cross-platform scripts or deployment | [Platform support](../docs/platform-support.md) |
| Frontend stack selection or platform options | [Open design and documentation decisions](../docs/design-decisions.md) |
