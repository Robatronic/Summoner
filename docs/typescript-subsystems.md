# TypeScript subsystem design and constraints

## Process Adapters

Define process management through a common interface.

The agent's [TypeScript adapter contract](../summoner-ts/apps/agent/src/process-adapter.ts) describes one managed process. Optional methods expose the capabilities available on an adapter instance. The process manager owns desired state, while the adapter reports observed process and connection state separately. Console I/O carries raw bytes. Command parsing and authorization belong to the console layer.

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

Follow the [distributed operation requirements](architecture.md#distributed-operation) for process survival during agent termination.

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

Follow the [distributed operation requirements](architecture.md#distributed-operation) for routed networks, VLANs and explicitly configured endpoints.

Implement connection timeouts and reconnection policies.

Use bounded message sizes and validate incoming messages.

Handle connection closure and cleanup explicitly.

See the [discovery trust boundary](architecture.md#distributed-operation).

## Frontend Development

See the [technology stack](typescript-development.md#technology-stack) and [frontend selection requirements](design-decisions.md#frontend-stack).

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

Follow the [repository security objectives](requirements.md#security-and-diagnostics) and the [protocol security requirements](architecture.md#communication-protocol).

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
