# Summoner — TypeScript Development Instructions

## Scope

These instructions apply to the TypeScript implementation of Summoner, located in `summoner-ts/`.

Read and follow the repository-level AGENTS.md in addition to this document.

TypeScript shall be used throughout the implementation.

Node.js shall be used as the runtime for backend applications and services.

The web portal shall execute in a standard web browser.

The TypeScript implementation shall support Windows, Linux and macOS for development and production operation.

## Technology Stack

Use the following technologies unless an alternative is explicitly approved:

### Core Development

- TypeScript.
- Node.js LTS for backend applications and development tooling.
- ECMAScript modules (ESM).
- npm as the package manager.
- npm workspaces.
- tsx for development execution of Node.js applications.
- TypeScript compiler for compilation and type checking.
- Vitest for automated testing.

### Backend

- Zod for runtime schema validation.
- Pino for structured logging.
- Fastify for HTTP APIs.
- WebSockets for interactive communication.
- node-pty or an equivalent cross-platform library for interactive terminal functionality.

### Frontend

- TypeScript.
- Vite.
- Vue 3 or React, pending architectural evaluation.
- xterm.js for browser-based terminal functionality.
- An appropriate state management library where required.
- An appropriate UI component library where required.

The frontend framework and associated component libraries shall be selected before web portal development begins.

Keep backend services, communication protocols and domain models independent of the frontend framework.

Record the frontend framework selection in an Architectural Decision Record.

Introduce dependencies only when required by the current implementation.

Do not install the entire technology stack during initial project setup.

Do not introduce frontend dependencies until required by the current development milestone.

## Workspace Structure

The intended workspace structure is:

- `apps/agent/` — Local process management agent, executing under Node.js.
- `apps/server/` — Central management server, executing under Node.js.
- `apps/web/` — Web management portal, executing in a browser.
- `packages/protocol/` — Shared protocol types and validation.
- `packages/common/` — Shared utilities and types.
- `packages/ioc-shell/` — EPICS IOC shell functionality.

Use the `@summoner` npm package scope for internal packages.

The intended npm package names are:

- `summoner-ts` — Root workspace.
- `@summoner/agent` — Agent application.
- `@summoner/server` — Management server application.
- `@summoner/web` — Web portal application.
- `@summoner/protocol` — Protocol package.
- `@summoner/common` — Common utilities package.
- `@summoner/ioc-shell` — IOC shell package.

The root package shall be private.

Individual applications and internal packages should be private unless publication is explicitly authorized.

Keep application-specific functionality within the appropriate application.

Avoid circular dependencies between workspace packages.

Do not create empty packages or unnecessary abstractions solely to satisfy the intended directory structure.

## Runtime Separation

Distinguish between TypeScript as the implementation language and the runtime environments in which compiled applications execute.

The agent and management server execute under Node.js.

The web portal executes in a browser.

Shared packages should remain runtime-independent where practical.

- Do not introduce Node.js-specific dependencies into browser-compatible packages.
- Do not introduce browser-specific dependencies into backend packages.
- Isolate runtime-specific functionality behind appropriate interfaces.
- Keep shared domain models independent of Node.js and browser APIs.
- Keep shared protocol definitions independent of transport implementations.
- Avoid unnecessary duplication of functionality between runtime environments.
- Explicitly document runtime requirements for shared packages.

Do not assume that all TypeScript code can execute in every JavaScript runtime.

## Application Structure

Applications should generally contain:

- `src/` — Application source code.
- `tests/` — Automated tests.
- `package.json` — Package configuration and scripts.
- `tsconfig.json` — TypeScript configuration.
- `README.md` — Application-specific documentation where needed.

Generated output should normally reside in `dist/`.

The root workspace should contain:

- `package.json`
- `package-lock.json`
- `tsconfig.base.json`
- `AGENTS.md`
- `README.md`

Use the root workspace to coordinate shared development dependencies and workspace-level commands.

## TypeScript Configuration

- Enable strict TypeScript checking.
- Use a shared `tsconfig.base.json` where appropriate.
- Use NodeNext module and module resolution settings for Node.js applications.
- Use appropriate bundler-oriented configuration for browser applications.
- Generate source maps.
- Do not emit production JavaScript when compilation errors exist.
- Use project-local development dependencies.
- Use explicit configuration for Node.js and browser-specific types.
- Avoid introducing browser-specific globals into backend applications.
- Avoid introducing Node.js-specific dependencies into browser applications.

Use additional strictness options where practical, including:

- `noUncheckedIndexedAccess`
- `exactOptionalPropertyTypes`
- `forceConsistentCasingInFileNames`
- `noImplicitOverride`

Do not disable compiler checks merely to suppress legitimate errors.

## Coding Standards

- Use four spaces for indentation.
- Use descriptive names.
- Use camelCase for variables, functions and methods.
- Use PascalCase for classes, interfaces and types.
- Use UPPER_SNAKE_CASE for constants where appropriate.
- Prefer const over let.
- Avoid var.
- Prefer explicit interfaces for public component contracts.
- Avoid the any type.
- Use unknown for untrusted or unknown values and narrow the type explicitly.
- Prefer readonly properties where mutation is unnecessary.
- Prefer named exports.
- Avoid non-null assertions unless justified.
- Use async/await for asynchronous operations.
- Handle rejected promises explicitly.
- Use discriminated unions where appropriate.
- Avoid excessive nesting and unnecessarily large functions.
- Prefer composition over inheritance.
- Avoid unnecessary global state.
- Use JSDoc or TSDoc for public APIs and non-obvious behaviour.

Follow established project conventions when modifying existing files.

Comments should explain intent, constraints and non-obvious behaviour rather than simply restating the code.

## File Naming

Use lowercase kebab-case for ordinary TypeScript source filenames.

Examples:

- `process-adapter.ts`
- `native-process-adapter.ts`
- `procserv-adapter.ts`
- `process-manager.ts`
- `console-manager.ts`
- `input-lock.ts`
- `command-executor.ts`
- `platform-services.ts`

Use PascalCase for frontend component filenames where consistent with the selected framework.

Examples:

- `ProcessList`
- `ConsoleView`
- `AgentStatus`

Use the appropriate file extension for the selected frontend framework.

Use `.test.ts` for ordinary TypeScript test files and framework-appropriate extensions for component tests.

Use lowercase names for ordinary directories and npm packages.

Use consistent case in filenames and imports.

Do not rely on case-insensitive filesystem behaviour.

## Node.js Backend Development

Prefer built-in Node.js modules when they adequately satisfy requirements.

Use the `node:` prefix when importing built-in modules.

Potentially useful modules include:

- `node:child_process`
- `node:net`
- `node:dgram`
- `node:events`
- `node:stream`
- `node:fs`
- `node:fs/promises`
- `node:path`
- `node:os`
- `node:crypto`
- `node:readline`
- `node:worker_threads`

Use platform-independent path handling.

Avoid blocking the Node.js event loop.

Prefer asynchronous filesystem and network operations for runtime services.

Consider stream backpressure and bounded buffering.

Clean up timers, event listeners, sockets and child processes.

Use AbortSignal where appropriate for cancellation.

Do not use worker threads unless justified by CPU-intensive workloads or other specific requirements.

## Module Management

Use ECMAScript modules.

- Use import and export syntax.
- Use named exports by default.
- Avoid CommonJS unless required for compatibility.
- Follow NodeNext-compatible import conventions for Node.js applications.
- Use explicit file extensions where required by the runtime.
- Avoid unnecessary barrel files and circular imports.
- Define public package exports explicitly where appropriate.

Do not assume that a module resolving successfully in the IDE will necessarily resolve in the compiled application.

Verify compiled backend applications using the intended Node.js runtime.

Verify frontend applications using the intended browser environment.

## Process Adapters

Define process management through a common interface.

Implement adapters independently of the web interface and network transport.

Do not assume that all processes support identical lifecycle operations.

Expose capabilities explicitly where necessary.

Potential adapter capabilities include:

- Start.
- Stop.
- Restart.
- Console input.
- Console output.
- Terminal resizing.
- Health monitoring.
- Resource monitoring.
- Process-tree management.

Distinguish process state, desired state and connection state.

Distinguish raw console data from parsed command responses.

Do not assume raw TCP provides complete Telnet protocol support.

Prefer explicit executable paths and argument arrays when launching processes.

Avoid using shell execution unless required and explicitly justified.

Ensure process resources are cleaned up appropriately.

Do not assume that child processes will survive agent termination.

Document process ownership and lifecycle semantics.

## Console Implementation

Use event-driven or stream-based interfaces for process output.

Support multiple independent output subscribers.

Use bounded buffers for console history.

Do not allow slow subscribers to block managed process output.

Implement input ownership using an explicit lease mechanism.

Input leases should support:

- Acquisition.
- Renewal.
- Release.
- Expiration.
- Cleanup following client disconnection.

Serialize input operations where necessary.

Do not allow concurrent input operations to corrupt command execution.

Support command execution timeouts and cancellation.

Use try/finally or equivalent mechanisms to ensure acquired resources are released.

Do not forward unvalidated partial commands in restricted command sessions.

Treat raw terminal access as a distinct privileged capability.

Preserve terminal control sequences where required.

## Configuration and Validation

Use runtime schema validation for:

- Configuration files.
- Network messages.
- API request bodies.
- External data.
- Deployment manifests.

Use Zod where appropriate.

Do not assume TypeScript types provide runtime validation.

Prefer deriving TypeScript types from validation schemas where practical.

Keep language-independent protocol schemas authoritative for interoperable messages.

Avoid maintaining conflicting copies of protocol definitions.

Provide meaningful validation errors.

Validate configuration before applying it.

## Networking

Use appropriate networking APIs and libraries.

Potential backend technologies include:

- `node:dgram` for UDP discovery.
- `node:net` for TCP communication.
- WebSockets for persistent bidirectional communication.
- Fastify for HTTP APIs.
- HTTPS or other appropriately secured protocols for file transfer.

Use standard browser networking APIs for frontend communication where appropriate.

Support configurable listening addresses and ports.

Avoid hardcoded network interfaces.

Account for IPv4, IPv6 and multiple network interfaces where applicable.

Do not assume that UDP broadcasts traverse routers or VLANs.

Support explicitly configured endpoints.

Implement connection timeouts and reconnection policies.

Use bounded message sizes and validate incoming messages.

Handle connection closure and cleanup explicitly.

Do not treat network discovery as authentication.

## Frontend Development

Use TypeScript for frontend application development.

Use Vite for frontend development and production builds.

The frontend framework shall be selected before web portal development begins.

Evaluate Vue 3 and React based on:

- Maintainability.
- TypeScript integration.
- Component ecosystem.
- Reactive data handling.
- WebSocket integration.
- Testing support.
- Accessibility.
- Long-term support.
- Suitability for industrial management interfaces.

Do not select a frontend framework without documenting the decision and obtaining approval.

Use reusable components where appropriate.

Separate:

- Presentation components.
- Application state.
- API clients.
- WebSocket clients.
- Domain models.

Use an appropriate state management library where shared application state justifies it.

Use xterm.js for interactive terminal functionality.

Do not implement terminal emulation from scratch without justification.

Do not rely on frontend authorization checks as the sole security enforcement mechanism.

Ensure management operations provide clear success, failure and pending states.

Consider efficient handling of high-frequency process updates and console output.

Avoid unnecessary frontend dependencies.

Keep frontend framework-specific functionality isolated from shared packages and backend services.

## Dependencies

- Install dependencies using npm.
- Install dependencies in the appropriate workspace.
- Use development dependencies for build and test tools.
- Maintain and commit package-lock.json.
- Do not commit node_modules.
- Avoid unnecessary dependencies.
- Prefer established and maintained libraries.
- Do not install packages globally unless explicitly requested.
- Review dependency security implications.
- Review dependency licensing where appropriate.
- Do not automatically approve arbitrary dependency installation scripts.
- Do not use npm audit fix --force without approval.
- Do not introduce major dependency upgrades without justification.

Use reproducible installations in continuous integration.

Prefer npm ci when installing from an existing, valid lock file in automated environments.

## npm Scripts

Use consistent npm script names where applicable:

- `dev` — Run the application in development mode.
- `start` — Run the production application.
- `build` — Build the application.
- `typecheck` — Perform TypeScript type checking.
- `test` — Execute automated tests.
- `test:watch` — Execute tests in watch mode.
- `lint` — Perform static code analysis.
- `format` — Apply code formatting.

Do not define scripts that do not perform meaningful operations.

Use cross-platform npm scripts.

Avoid shell-specific commands in package.json.

Use workspace-level scripts to coordinate application builds and tests.

Ensure shared packages are built before dependent packages when required.

## Error Handling

Distinguish expected operational failures from programming errors.

- Do not silently swallow exceptions.
- Provide meaningful error messages.
- Preserve relevant error context.
- Use typed error definitions where appropriate.
- Avoid exposing sensitive internal details to unauthorized clients.
- Handle asynchronous errors explicitly.
- Ensure resources are released when operations fail.
- Use finally blocks where appropriate.
- Avoid excessive or uncontrolled retries.

Do not terminate the entire agent because an individual managed process fails unless explicitly required.

## Logging

Use structured logging for operational components.

Use Pino where appropriate for backend applications.

Include relevant context such as:

- Node ID.
- Process ID.
- Session ID.
- Request ID.
- User ID.
- Operation.
- Timestamp.

Distinguish application logs from managed process console output.

Use configurable log levels.

Do not log credentials or other sensitive information.

Avoid excessive logging of high-frequency events.

Consider log rotation, retention and storage limits.

## Security

Follow the repository-level security requirements.

In addition:

- Avoid eval and dynamically constructed executable code.
- Avoid shell command construction from untrusted input.
- Validate filesystem paths and deployment destinations.
- Validate external messages before processing them.
- Enforce authorization at execution boundaries.
- Use appropriate cryptographic APIs rather than custom cryptography.
- Do not hardcode credentials or secrets.
- Avoid exposing unrestricted administrative endpoints.
- Do not enable permissive CORS policies without justification.
- Apply appropriate limits to incoming requests and messages.
- Do not trust data solely because it satisfies a TypeScript interface.
- Do not embed backend credentials or secrets in frontend application bundles.
- Treat all browser clients as untrusted.

Treat configuration changes, deployment operations and raw terminal access as privileged operations.

## Platform Support

Summoner's TypeScript implementation shall support Windows, Linux and macOS for both development and production operation.

### Implementation Guidelines

- Prefer cross-platform Node.js APIs for backend functionality.
- Use `node:path` for filesystem path manipulation.
- Use `node:os` for operating-system information.
- Use `node:fs` and `node:fs/promises` for filesystem operations.
- Use `process.platform` and capability detection where platform-specific behaviour is necessary.
- Prefer `node:child_process.spawn()` with explicit executable paths and argument arrays.
- Avoid shell-dependent process execution where practical.
- Use node-pty or an equivalent cross-platform library for interactive terminal functionality.
- Isolate platform-specific process management behind interfaces.
- Account for differences between Windows and POSIX process signals.
- Do not assume POSIX process groups are available on Windows.
- Account for differences in executable names, extensions and permissions.
- Use cross-platform npm scripts.
- Avoid hardcoded shell commands in package.json.
- Use UTF-8 for text-based configuration and communication protocols.
- Preserve raw terminal data where necessary.
- Account for filesystem case sensitivity and line-ending differences.
- Avoid hardcoded installation, configuration and data directories.
- Keep browser-compatible code independent of operating-system-specific backend APIs.

### Platform-Specific Mechanisms

Potential platform-specific mechanisms include:

Windows:

- ConPTY.
- Windows Job Objects or equivalent process-tree management.
- Windows Services.

Linux:

- POSIX pseudo-terminals.
- POSIX process groups.
- systemd.

macOS:

- POSIX pseudo-terminals.
- POSIX process groups.
- launchd.

These mechanisms are potential implementation options rather than mandatory dependencies.

Do not introduce platform-specific implementations until required.

Expose unsupported capabilities explicitly.

### Testing and Deployment

- Run unit tests on Windows, Linux and macOS.
- Use platform-specific integration tests for process lifecycle management.
- Test native Windows functionality on Windows rather than relying exclusively on WSL.
- Test Linux-specific functionality on Linux or WSL where appropriate.
- Verify production-specific Linux service behaviour on a suitable Linux environment.
- Support native installation without requiring Docker or WSL.
- Support containerized deployment where appropriate.
- Document platform-specific dependencies and limitations.
- Test frontend functionality in supported web browsers.

Platform-specific code must be isolated, testable and explicitly documented.

## Testing

Use Vitest.

Keep core components testable without requiring network services or production IOCs.

Use dependency injection and simulated process adapters where appropriate.

Test:

- Process lifecycle transitions.
- Unexpected process termination.
- Automatic restart policies.
- Console output distribution.
- Input ownership.
- Concurrent access.
- Command authorization.
- Configuration validation.
- Cancellation and timeouts.
- Resource cleanup.
- Network disconnection and reconnection.
- Invalid protocol messages.
- Platform-specific behaviour.

Add frontend component and browser integration tests when frontend development begins.

Select frontend testing libraries appropriate to the chosen framework.

Prefer deterministic tests.

Avoid unnecessary reliance on arbitrary sleep intervals.

Use temporary directories and dynamically assigned network ports where appropriate.

Clean up test resources.

Do not require production credentials or operational IOCs.

Run relevant tests and TypeScript type checking after making changes.

## Continuous Integration

Maintain a continuous integration configuration that supports:

- Windows.
- Linux.
- macOS.

Continuous integration should perform applicable:

- Dependency installation.
- Type checking.
- Compilation.
- Unit testing.
- Integration testing.
- Static analysis.
- Frontend production builds.
- Browser testing when appropriate.

Platform-specific tests may be conditionally executed.

Document the reason for platform-specific exclusions.

Do not treat skipped tests as evidence of compatibility.

## Version Control

- Maintain package-lock.json in version control.
- Exclude node_modules.
- Exclude generated build output unless explicitly required.
- Exclude coverage reports.
- Exclude local credentials and secrets.
- Exclude temporary files and runtime logs.
- Avoid committing machine-specific IDE configuration.
- Preserve unrelated user changes.

Do not commit, push or publish without explicit authorization.

## Documentation

Maintain implementation-specific documentation where appropriate.

Document:

- Development environment setup.
- Build and test commands.
- Application configuration.
- Public TypeScript interfaces.
- Package responsibilities.
- Runtime requirements.
- Platform-specific behaviour.
- Operational limitations.
- Deployment procedures.

Update repository-level documentation when changes affect language-independent requirements, architecture or protocol specifications.

Do not document proposed functionality as though it has already been implemented.

## Initial Development Priorities

Implement Summoner incrementally.

The initial priorities are:

1. Establish the npm workspace and TypeScript configuration.
2. Create the basic Node.js agent application.
3. Establish automated testing.
4. Define the process adapter interface.
5. Implement a simulated process adapter for testing.
6. Implement native process management.
7. Verify native process management across supported operating systems.
8. Implement console output subscriptions and buffering.
9. Implement exclusive input ownership.
10. Implement controlled command execution and response capture.
11. Integrate existing procServ instances.
12. Define and implement the network protocol.
13. Implement agent discovery and registration.
14. Implement the management server.
15. Evaluate and select the frontend framework.
16. Implement the web portal.
17. Extend authentication, authorization and auditing as management interfaces are introduced.
18. Implement configuration and deployment management.
19. Consider advanced diagnostics and AI integration.

Security and reliability requirements apply throughout development, not only during later development stages.

Do not implement later development stages unless requested.

## Completion Criteria

For each development task:

- Implement the requested functionality.
- Preserve existing architectural constraints.
- Add or update relevant tests.
- Run applicable type checking and tests.
- Update relevant documentation.
- Report files changed.
- Report commands executed and their results.
- Report outstanding issues and limitations.
- Report assumptions and decisions made without explicit guidance.

Do not claim functionality is complete or verified when relevant checks have not been performed.
