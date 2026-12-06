# Summoner project requirements

## Project Overview

Summoner is a distributed process management, monitoring, deployment and orchestration platform initially targeting EPICS Input/Output Controllers (IOCs).

Summoner is intended to provide an alternative to, and interoperability with, existing procServ installations.

Although EPICS is the initial target, the underlying process management architecture shall remain sufficiently generic to support other long-running processes, interactive applications and services.

Summoner shall be designed as a cross-platform application supporting Windows, Linux and macOS.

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

These are long-term objectives. Follow the [repository scope instructions](../AGENTS.md).
