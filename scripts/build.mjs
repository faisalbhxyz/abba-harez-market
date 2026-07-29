import { spawnSync } from "node:child_process";

/**
 * Cloudflare CI runs `npm run build`.
 * OpenNext then re-invokes `npm run build` after setting NEXT_PRIVATE_STANDALONE.
 * If this script always called OpenNext, that recurses forever.
 *
 * - Nested (OpenNext child): run `next build` only (standalone mode already set).
 * - Top-level: run full `opennextjs-cloudflare build`.
 */
function run(command, args = []) {
  const result = spawnSync(command, args, {
    stdio: "inherit",
    shell: true,
    env: process.env,
  });
  if ((result.status ?? 1) !== 0) {
    process.exit(result.status ?? 1);
  }
}

if (process.env.NEXT_PRIVATE_STANDALONE === "true") {
  run("npx", ["next", "build"]);
} else {
  run("npx", ["opennextjs-cloudflare", "build"]);
}
