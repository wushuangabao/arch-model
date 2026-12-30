import { defineConfig } from 'vitest/config'
export default defineConfig({
  test: {
    include: [
      'tests/standalone/**/*.spec.ts',
      'tests/dto-review.spec.ts',
      'tests/board-state.spec.ts',
      'tests/selection-context.spec.ts',
      'tests/session-directory.spec.ts',
      'tests/svg-anchor-navigation.spec.tsx',
    ],
    testTimeout: 30_000,
    hookTimeout: 30_000,
    // Avoid simultaneous cold starts of multiple Mermaid/JSDOM workers on hosted Macs.
    maxWorkers: process.env.GITHUB_ACTIONS && process.platform === 'darwin' ? 1 : 3,
  },
})
