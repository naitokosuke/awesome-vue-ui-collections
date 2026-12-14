// Fetches every library's npm stats into build/npm-stats.json: `node build/fetch-npm-stats.ts`.
// Only .github/workflows/npm-stats.yml runs it, once a day.
import { globSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import type { LibraryMeta } from "../src/libs/types.ts";
import { fetchStats, STATS_FILE } from "./npm-stats.ts";

const metas: LibraryMeta[] = await Promise.all(
  globSync("src/libs/*/meta.ts").map(async (file) => (await import(pathToFileURL(file).href)).meta),
);
// Sorted, so a day's commit only shows the numbers that changed.
const stats = await fetchStats(metas.flatMap((meta) => meta.package ?? []).sort());

// A missing downloads count is a failure too: `weeklyDownloads` is only null when that request failed.
const failed = Object.entries(stats.packages)
  .filter(([, stats]) => stats?.weeklyDownloads == null)
  .map(([name]) => name);
if (failed.length > 0) {
  console.error(`Could not fetch ${failed.join(", ")} from npm (see the warnings above); ${STATS_FILE} is unchanged.`);
  process.exit(1);
}
writeFileSync(STATS_FILE, `${JSON.stringify(stats, null, 2)}\n`);
