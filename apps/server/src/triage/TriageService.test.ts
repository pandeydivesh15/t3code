import * as NodeServices from "@effect/platform-node/NodeServices";
import { assert, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";

import * as ServerConfig from "../config.ts";
import * as TriageService from "./TriageService.ts";

const testLayer = TriageService.layer.pipe(
  Layer.provideMerge(
    ServerConfig.layerTest(process.cwd(), {
      prefix: "t3-triage-service-",
    }),
  ),
  Layer.provideMerge(NodeServices.layer),
);

it.effect("prepares a local triage session without a Git service", () =>
  Effect.gen(function* () {
    const triage = yield* TriageService.TriageService;
    const fs = yield* FileSystem.FileSystem;
    const config = yield* ServerConfig.ServerConfig;

    const { prompt } = yield* triage.prepare({ client: {} });

    assert.include(prompt, "triage-playbook.md");
    const root = `${config.stateDir}/triage`;
    const [session] = yield* fs.readDirectory(root);
    const playbook = yield* fs.readFileString(`${root}/${session}/triage-playbook.md`);
    assert.include(playbook, "Keep diagnosis local.");
    assert.deepEqual(yield* fs.exists(`${config.baseDir}/source`), false);
  }).pipe(Effect.provide(testLayer)),
);
