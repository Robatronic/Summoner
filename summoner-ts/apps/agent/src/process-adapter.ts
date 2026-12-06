/** Observed lifecycle state of the managed process. */
export type ProcessState = 'unknown' | 'stopped' | 'starting' | 'running' | 'stopping'

/** Target lifecycle state set by the process manager. */
export type DesiredProcessState = 'stopped' | 'running'

/** Availability of the adapter's connection to the process or its supervisor. */
export type ProcessConnectionState = 'not-applicable' | 'connecting' | 'connected' | 'disconnected'

export interface ProcessStatus {
    readonly state: ProcessState
    readonly connectionState: ProcessConnectionState
    readonly uptimeMs?: number
}

/** Raw terminal bytes, including any terminal control sequences. */
export type ConsoleOutputListener = (data: Readonly<Uint8Array>) => void

export interface TerminalSize {
    readonly columns: number
    readonly rows: number
}

export type ProcessHealth = 'healthy' | 'unhealthy' | 'unknown'

/** Resource measurements, with unavailable metrics omitted. */
export interface ProcessResourceUsage {
    readonly cpuTimeMs?: number
    readonly residentMemoryBytes?: number
}

/**
 * Controls or observes a single managed process. Optional methods expose the
 * capabilities supported by this adapter instance.
 *
 * Implementations document process ownership and what happens to the process
 * when the agent exits. A disconnected supervisor does not imply a stopped process.
 */
export interface ProcessAdapter {
    getStatus(): Promise<ProcessStatus>
    start?(): Promise<void>
    stop?(): Promise<void>
    restart?(): Promise<void>
    writeConsoleInput?(data: Readonly<Uint8Array>): Promise<void>

    /**
     * Subscribe to raw output independently of other subscribers. Returns a
     * function that removes this subscription. Slow subscribers must not hold
     * up managed process output.
     */
    subscribeConsoleOutput?(listener: ConsoleOutputListener): () => void

    resizeTerminal?(size: TerminalSize): Promise<void>
    getHealth?(): Promise<ProcessHealth>
    getResourceUsage?(): Promise<ProcessResourceUsage>

    /** Stop the managed process and its descendants where supported. */
    stopProcessTree?(): Promise<void>

    /** Release resources held by this adapter. Consult its ownership contract for process lifetime. */
    dispose(): Promise<void>
}
