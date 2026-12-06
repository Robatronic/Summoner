import { expect, test, vi } from 'vitest'

test('prints the agent startup message', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})

    try {
        await import('../src/index.js')

        expect(log).toHaveBeenCalledExactlyOnceWith('Summoner agent scaffold started.')
    } finally {
        log.mockRestore()
    }
})
