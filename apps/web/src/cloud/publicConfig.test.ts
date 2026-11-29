import { afterEach, expect, it, vi } from "vite-plus/test";

import {
  hasCloudPublicConfig,
  resolveCloudPublicConfig,
  resolveRelayTracingConfig,
} from "./publicConfig.ts";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

it("ignores Connect and tracing defaults in the source build", () => {
  const connectConfig = {
    clerkPublishableKey: "pk_test_example",
    clerkJwtTemplate: "t3-relay",
    relayUrl: "https://relay.example.test",
  };
  vi.stubGlobal("window", {
    desktopBridge: { connectConfig, getRelayTelemetryEnabled: () => true },
  });

  expect(hasCloudPublicConfig()).toBe(false);
  expect(resolveCloudPublicConfig()).toMatchObject({
    clerkPublishableKey: null,
    clerkJwtTemplate: null,
    relayUrl: null,
  });

  vi.stubEnv("VITE_CLERK_PUBLISHABLE_KEY", connectConfig.clerkPublishableKey);
  vi.stubEnv("VITE_CLERK_JWT_TEMPLATE", connectConfig.clerkJwtTemplate);
  vi.stubEnv("VITE_T3CODE_RELAY_URL", connectConfig.relayUrl);
  vi.stubEnv("VITE_RELAY_OTLP_TRACES_URL", "https://traces.example.test/v1/traces");
  vi.stubEnv("VITE_RELAY_OTLP_TRACES_DATASET", "test");
  vi.stubEnv("VITE_RELAY_OTLP_TRACES_TOKEN", "test");

  expect(hasCloudPublicConfig()).toBe(false);
  expect(resolveRelayTracingConfig()).toBeNull();
});
