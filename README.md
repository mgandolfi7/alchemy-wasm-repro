TO reproduce, run `pnpm dev` and observe the error pasted below. Then run `pnpm dev:wrangler` and observe how the .wasm module is initialized properly.

```zsh
found root dir: /Users/my-username/dev/repro/alchemy-wasm-repro
Alchemy (v0.90.1)
App: bundler
Phase: up
Stage: my-username
WARN Development mode is in beta. Please report any issues to https://github.com/alchemy-run/alchemy/issues.
[creating]  worker Creating Resource...
✘ [ERROR] ENOENT: no such file or directory, copyfile '/Users/my-username/dev/repro/alchemy-wasm-repro/src/esbuild-wasm/esbuild.wasm' -> '/Users/my-username/dev/repro/alchemy-wasm-repro/.alchemy/out/bundler-worker-my-username/0bbeec4426aa3ff6d25fcfcffa09b0f569d889ab58b5e63cec7522e45ef5f324.wasm' [plugin alchemy-wasm]

    node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:1217:21:
      1217 │         let result = await callback({
           ╵                      ^

    at async Object.copyFile (node:internal/fs/promises:618:10)
    at async file:///Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/alchemy@0.90.1_workerd@1.20260401.1_wrangler@4.80.0_@cloudflare+workers-types@4.20260405.1_/node_modules/alchemy/lib/cloudflare/bundle/plugin-wasm.js:32:17
    at async requestCallbacks.on-resolve (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:1217:22)                                                                                    at async handleRequest (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:628:11)

  This error came from the "onResolve" callback registered here:

    node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:1141:20:
      1141 │       let promise = setup({
           ╵                     ^

                                                                                            at setup (file:///Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/alchemy@0.90.1_workerd@1.20260401.1_wrangler@4.80.0_@cloudflare+workers-types@4.20260405.1_/node_modules/alchemy/lib/cloudflare/bundle/plugin-wasm.js:15:19)      at handlePlugins (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:1141:21)                                                                                                        at buildOrContextImpl (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:854:5)
    at Object.buildOrContext (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:680:5)
    at /Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:2035:68
    at new Promise (<anonymous>)
    at Object.context (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:2035:27)                                                                                                       at Object.context (/Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/esbuild@0.25.12/node_modules/esbuild/lib/main.js:1877:58)                                                                                                       at ESBuild.watch (file:///Users/my-username/dev/repro/alchemy-wasm-repro/node_modules/.pnpm/alchemy@0.90.1_workerd@1.20260401.1_wrangler@4.80.0_@cloudflare+workers-types@4.20260405.1_/node_modules/alchemy/lib/cloudflare/worker-bundle.js:212:43)

                                                                                                                          The plugin "alchemy-wasm" was triggered by this import

                                                                      src/index.ts:2:23:
      2 │ import wasmModule from "esbuild-wasm/esbuild.wasm";
        ╵                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~
ERROR Error bundling worker `worker`, see detailed logs above.                                                            ^C%
```


