import { defineConfig } from "vitest/config";

// The tests read the built site, so they do without the plugins of the build.
export default defineConfig({ test: { include: ["tests/**/*.test.ts"] } });
