# Summoner — Agent Instructions

## Project Overview

Summoner is a distributed process management, monitoring, deployment and orchestration platform initially targeting EPICS Input/Output Controllers (IOCs).

Summoner is intended to provide an alternative to, and interoperability with, existing procServ installations.

Although EPICS is the initial target, the underlying process management architecture shall remain sufficiently generic to support other long-running processes, interactive applications and services.

Summoner shall be designed as a cross-platform application supporting Windows, Linux and macOS.

## Repository Structure

- `summoner-ts/` — TypeScript implementation, using Node.js for backend services and browser-based technologies for the web interface.
- `summoner-py/` — Potential Python implementation.
- `protocol/` — Language-independent protocol definitions and schemas.
- `docs/` — Architecture, requirements, design decisions and technical documentation.
- `config/` — Shared configuration examples, where appropriate.

The TypeScript and Python implementations should be capable of interoperating through a common, versioned communication protocol.

Do not assume that either implementation defines the protocol.

Language-independent requirements and protocol specifications shall reside at the repository level.

Implementation-specific instructions shall reside in the corresponding implementation directory.

## Functional Objectives

The intended capabilities of Summoner include:

### Process Management

- Starting, stopping, restarting and monitoring processes.
- Automatic process restart with configurable restart policies.
- Native process management using pseudo-terminals where appropriate.
- Management of interactive and non-interactive processes.
- Integration with existing procServ-managed IOCs.
- Discovery of existing local procServ instances.
- Monitoring process health, uptime and resource utilization.
- Configurable process startup arguments, working directories and environment variables.

### Distributed Operation

- Network discovery using UDP broadcasts and configurable unicast addresses.
- Distributed process management across multiple hosts.
- Automatic registration and discovery of management agents.
- Monitoring agent availability and connectivity.
- Independent operation of local agents.
- Support for centralized and standalone operation.

### Console Management

- Simultaneous console access by multiple clients.
- Real-time distribution of process output.
- Read-only console access.
- Exclusive console input locking.
- Configurable command-level authorization.
- Automated command execution and output capture.
- Console history, scrollback and logging.
- Interactive terminal support.

### Configuration and Deployment

- Web-based configuration and management.
- Adding, modifying and removing managed process definitions.
- Persistent configuration storage.
- IOC deployment and configuration management.
- File transfer and synchronization.
- Configuration validation.
- Deployment verification and rollback.

### Security and Diagnostics

- Authentication and authorization.
- Auditing of administrative and privileged operations.
- Configurable access control.
- Operational logging.
- Future AI-assisted diagnostics and anomaly detection.
- Future automated diagnostic workflows.

These are long-term objectives. Do not implement functionality that has not been requested for the current development task.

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

## Cross-Platform Compatibility

Summoner shall support Windows, Linux and macOS.

Cross-platform compatibility applies to both development and production environments.

### General Requirements

- Keep core application logic platform-independent.
- Isolate operating-system-specific functionality behind interfaces and adapters.
- Prefer cross-platform libraries and standard runtime APIs.
- Detect platform capabilities at runtime where appropriate.
- Do not assume the presence of Bash, PowerShell or any particular command shell.
- Do not hardcode platform-specific filesystem paths.
- Support configurable installation, configuration, data and log directories.
- Account for differences in filesystem permissions, case sensitivity, path separators and line endings.
- Account for differences in process creation, termination, signals and process-tree management.
- Support platform-appropriate terminal and pseudo-terminal implementations.
- Avoid requiring administrator or root privileges for normal operation.
- Provide clear diagnostic messages when a capability is unavailable on a particular platform.
- Do not require Docker, WSL or virtualization for ordinary native operation.

### Platform-Specific Functionality

Platform-specific functionality shall be isolated from core application logic.

Examples include:

- Linux systemd integration.
- Windows Service integration.
- macOS launchd integration.
- Process enumeration and discovery.
- Process-tree termination.
- Pseudo-terminal management.
- Filesystem permissions.
- Operating-system-specific network configuration.
- Installation and service registration.

Not all adapters are required to support every operating system.

Unsupported capabilities must be explicitly reported rather than silently ignored.

Prefer capability detection over unnecessary operating-system checks.

Do not introduce platform-specific abstractions before they are needed.

### Cross-Platform Testing

- Test platform-independent functionality on Windows, Linux and macOS.
- Use platform-specific integration tests where necessary.
- Maintain a cross-platform