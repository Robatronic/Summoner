# Summoner

Summoner is an early-stage project for distributed process management, monitoring, and deployment. Its first target is EPICS Input/Output Controllers (IOCs), with the goal of interoperating with existing procServ installations and providing an alternative for managing IOCs. The planned process management architecture also supports other long-running processes, interactive applications, and services.

## Current functionality

The [TypeScript workspace](summoner-ts/) contains shared compiler settings, npm scripts, and a Node.js agent scaffold that prints a startup message and exits. The [Python directory](summoner-py/) contains a placeholder README. Agent process management, the management server, the web portal, procServ integration, and the Python implementation are planned.

## Planned architecture

| Component | Planned responsibilities |
| --- | --- |
| Agent | Manage local process lifecycles, monitor health, integrate with existing procServ instances, handle console I/O, and perform local deployment operations. |
| Management server | Discover and register agents, aggregate status, route management requests and console sessions, and coordinate authentication, authorization, auditing, configuration, and deployment. |
| Web portal | Display agent and process status, provide interactive consoles and lifecycle controls, and expose configuration, deployment, logs, and diagnostics through documented backend interfaces. |

Agents are designed to operate independently of the management server. The agent and server may run on the same host or on separate hosts. Discovery is planned to support UDP broadcasts and explicitly configured endpoints, with sensitive management operations carried over authenticated, protected channels. A versioned, language-independent protocol is intended to support interoperability between TypeScript and a potential Python implementation.

Planned capabilities include configurable restart policies, simultaneous console access with exclusive input ownership, controlled command execution, and deployment verification and rollback. Windows, Linux, and macOS are targets for both development and production. The frontend framework is pending evaluation.

## Documentation

- [Project requirements](docs/requirements.md)
- [Architecture and protocol requirements](docs/architecture.md)
- [Windows, Linux, and macOS support](docs/platform-support.md)
- [TypeScript development conventions](docs/typescript-development.md)
- [TypeScript subsystem design and constraints](docs/typescript-subsystems.md)
- [Open design and documentation decisions](docs/design-decisions.md)
