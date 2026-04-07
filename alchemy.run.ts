import alchemy from "alchemy";
import { Worker } from "alchemy/cloudflare";
import path from "node:path";

const app = await alchemy("bundler");

export const bundler = await Worker("worker", {
  entrypoint: path.join(import.meta.dirname, "src", "index.ts"),
});

if (import.meta.main) {
  console.log({ url: bundler.url });
}

await app.finalize();
