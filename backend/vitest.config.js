import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    setupFiles: ['./tests/setup.js'],
    testTimeout: 20_000,
    // database tests share one PostgreSQL database; run files one after another
    fileParallelism: false,
  },
});
