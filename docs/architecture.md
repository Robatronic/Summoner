# Summoner architecture and protocol requirements

## Repository Structure

| Path | Current status and intended role |
| --- | --- |
| `summoner-ts/` | Contains the npm workspace, shared compiler configuration and a Node.js agent scaffold. Agent process management, the management server, the browser portal and shared packages are planned. |
| `summoner-py/` | Exists and contains only a placeholder README. The Python implementation is planned. |
| `protocol/` | Planned home for language-independent protocol definitions and schemas. The directory does not yet exist. |
| `docs/` | Exists and contains architecture, requirements, design decisions and technical documentation. |
| `config/` | Planned home for shared configuration examples where appropriate. The directory does not yet exist. |

The TypeScript and Python implementations should be capable of interoperating through a common, versioned communication protocol.

Do not assume that either implementation defines the protocol.

Language-independent requirements and protocol specifications shall reside at the repository level.

Implementation-specific agent instructions reside in the corresponding implementation directory.

## Architectural Principles

- Prefer modular, loosely coupled components.
- Separate process management from network communication and user interfaces.
- Use interfaces and adapters to isolate platform-specific implementations.
- Separate configuration, runtime state and persistent data.
- Prefer composition over inheritance.
- Avoid unnecessary abstraction and premature optimization.
- Keep business logic independent of web frameworks and transport mechanisms.
- Use event-driven and asynchronous communication where appropriate.
- Maintain backward compatibility where practical.
- Version external communication protocols.
- Validate data at system boundaries.
- Prefer explicit contracts between components.
- Avoid circular dependencies.
- Design components to be independently testable.
- Prefer simple, maintainable solutions over unnecessarily complex frameworks.

## High-Level Architecture

Summoner is intended to consist of the following logical components:

### Agent

The agent is responsible for managing processes on a local host.

Responsibilities include:

- Local process lifecycle management.
- Native process adapters.
- Integration with existing procServ instances.
- Console input and output.
- Local configuration.
- Process monitoring.
- Local discovery.
- Deployment operations.
- Enforcement of applicable authorization policies.

### Management Server

The management server coordinates management activities across one or more agents.

Responsibilities include:

- Agent registration and discovery.
- Aggregation of process status.
- Authentication and authorization.
- Management APIs.
- Routing management requests.
- Routing console sessions.
- Centralized auditing.
- Configuration and deployment coordination.

### Web Portal

The web portal provides a browser-based management interface.

Responsibilities include:

- Displaying agents and managed processes.
- Displaying process status and health.
- Interactive console access.
- Process lifecycle operations.
- Configuration management.
- Deployment management.
- Viewing logs and diagnostic information.

The web portal shall communicate with backend services through documented interfaces.

Backend services shall not depend on a particular frontend framework.

### Shared Components

Shared components may include:

- Communication protocol definitions.
- Configuration schemas.
- Common data models.
- Error definitions.
- Process adapter contracts.
- IOC shell parsing and command classification.
- Reusable utilities.

The agent and management server shall be capable of running on the same host or on separate hosts.

Do not introduce unnecessary distributed-system complexity into standalone operation.

## Distributed Operation

Local agents must be capable of operating independently of the central management server.

Loss of network connectivity or management server availability must not unnecessarily interrupt running processes.

Agent failure, restart and upgrade behaviour must be explicitly considered.

Where practical, design process management so that managed processes can survive management application failures or upgrades.

Do not assume that processes launched directly as child processes will automatically survive agent termination.

Network discovery must not be treated as authentication or authorization.

Support deployment across routed networks and VLANs where UDP broadcasts may not propagate.

Support explicit configuration of remote endpoints as an alternative to automatic discovery.

Use unique, persistent identifiers for agents and managed processes.

Do not rely exclusively on hostnames, IP addresses or operating-system process IDs as persistent identifiers.

Account for duplicate discovery responses, reconnecting agents and stale registry entries.

## Communication Protocol

The communication protocol shall be language-independent and versioned.

- Maintain protocol definitions and schemas in the repository-level `protocol/` directory.
- Validate messages at communication boundaries.
- Distinguish requests, responses, events and notifications.
- Support request correlation identifiers.
- Support explicit error responses.
- Support capability negotiation where appropriate.
- Define timeout and cancellation behaviour.
- Account for malformed, incomplete and unsupported messages.
- Avoid exposing implementation-specific internal objects directly through the protocol.
- Maintain compatibility between TypeScript and Python implementations where practical.

UDP discovery should be limited to discovery-related functionality.

Sensitive management operations shall use authenticated and appropriately protected communication channels.
