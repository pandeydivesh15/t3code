import { describe, expect, it } from "vite-plus/test";

import { resolveCloudPublicConfig } from "./publicConfig";

describe("resolveCloudPublicConfig", () => {
  it("ignores valid cloud and tracing configuration", () => {
    expect(
      resolveCloudPublicConfig({
        clerk: { publishableKey: "pk_test_example", jwtTemplate: "t3-relay" },
        relay: { url: "https://relay.example.test" },
        observability: {
          tracesUrl: "https://traces.example.test",
          tracesDataset: "test",
          tracesToken: "test",
        },
      }),
    ).toEqual({
      clerk: {
        publishableKey: null,
        jwtTemplate: null,
      },
      relay: {
        url: null,
      },
      observability: {
        tracesUrl: null,
        tracesDataset: null,
        tracesToken: null,
      },
    });
  });
});
