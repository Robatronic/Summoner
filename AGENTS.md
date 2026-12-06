# Summoner agent instructions

- Implement only the requested scope. Treat the project objectives as long-term requirements and describe planned functionality as planned.
- Before modifying a subsystem, read its requirements and design documents below, then follow the applicable implementation directory's `AGENTS.md`. Use [.editorconfig](.editorconfig) for basic formatting.
- Keep language-independent requirements at the repository level, versioned protocol definitions and schemas in `protocol/`, and implementation-specific agent instructions in the relevant implementation directory. The TypeScript and potential Python implementations share the protocol contract.
- Preserve the boundaries between process management, transport and UI. Validate external data at system boundaries and preserve local agent operation when central management or network connectivity is unavailable.
- Support Windows, Linux and macOS in development and production. Isolate platform-specific functionality and explicitly report unsupported capabilities. Verify platform-independent functionality on all three systems.
- Follow the protocol requirements for UDP discovery. Discovery grants no authentication or authorization. Use authenticated, appropriately protected channels for sensitive management operations.

## Project documentation

| When working on | Consult |
| --- | --- |
| Process management, consoles, deployment, configuration or security objectives | [Project requirements](docs/requirements.md) |
| Component boundaries, distributed operation, discovery, identity or protocol | [Architecture](docs/architecture.md) and any relevant definitions in `protocol/` |
| OS-specific code, native operation, deployment or compatibility testing | [Platform support](docs/platform-support.md) |
| Pending choices and gaps in the existing instructions | [Open design and documentation decisions](docs/design-decisions.md) |
| TypeScript implementation | [TypeScript agent instructions](summoner-ts/AGENTS.md) |
