import { defineConfig } from "@neon/config/v1";

// Seeded by `neon config init --from-branch` from production.
// The AI Gateway is not readable from a branch (always available, credential-gated), so add
// `aiGateway: true` if the policy should declare it.
export default defineConfig({
  preview: {
    realtime: true,
  },
  buckets: {
    uploads: { access: "private" },
  },
  functions: {
    quantapi: {
      name: "QuantFlow Daily Game & Analytics API",
      source: "server/index.ts",
      env: {
        API_TOKEN_SECRET: {
          value: process.env.API_TOKEN_SECRET,
          required: true,
        },
        FIREWORKS_API_KEY: {
          value: process.env.FIREWORKS_API_KEY,
          required: false,
          onUndefined: "skip",
        },
        FIREWORKS_MODEL: {
          value:
            process.env.FIREWORKS_MODEL ??
            "accounts/fireworks/models/deepseek-v4p1-flash-1214",
          required: false,
        },
      },
    },
  },
});
