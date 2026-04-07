import type { bundler } from "../alchemy.run.js";
import wasmModule from "esbuild-wasm/esbuild.wasm";
import * as esbuild from "esbuild-wasm";

let initialized: Promise<void> | undefined;

export default {
  fetch: async () => {
    initialized ??= esbuild.initialize({
      wasmModule,
      worker: false,
    });

    await initialized;

    return Response.json({ ok: true });
  },
} as ExportedHandler<typeof bundler.Env>;
