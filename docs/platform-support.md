# Windows, Linux and macOS support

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
- See [open design decisions](design-decisions.md#incomplete-cross-platform-testing-instruction) for the incomplete testing instruction.

## TypeScript implementation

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
