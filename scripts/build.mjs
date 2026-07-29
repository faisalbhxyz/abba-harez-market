import { spawnSync } from "node:child_process";

/**
 * Cloudflare runs `npm run build`, and OpenNext also invokes `npm run build`
 * to compile Next.js. If both are `opennextjs-cloudflare build`, they recurse
 * forever. Use OPENNEXT_NESTED to run `next build` on the inner call.
 */
const nested = process.env.OPENNEXT_NESTED === "1";
const args = nested
  ? ["next", "build"]
  : ["opennextjs-cloudflare", "build"];

const result = spawnSync("npx", args, {
  stdio: "inherit",
  shell: true,
  env: {
    ...process.env,
    OPENNEXT_NESTED: "1",
  },
});

process.exit(result.status ?? 1);
