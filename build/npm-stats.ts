import { readFileSync } from "node:fs";
import { Temporal } from "temporal-polyfill-lite";
import type { Plugin } from "vite-plus";

/**
 * A `Temporal.Instant` in its string form. The stats travel to the page as JSON, so instants
 * are kept as strings here and revived with `Temporal.Instant.from()` where they're used.
 */
export type InstantString = string;

export interface PackageStats {
  /** `latest` dist-tag on npm. */
  latest: string;
  /** Publish time of `latest`. */
  released: InstantString;
  /** Downloads over the last 7 days, or null if the downloads API failed. */
  weeklyDownloads: number | null;
  /** GitHub repository from the package's `repository` field, if it points to GitHub. */
  github: { slug: string; url: string } | null;
}

export interface NpmStats {
  /** When the stats were fetched; null when no package could be fetched, so there is no "as of". */
  fetchedAt: InstantString | null;
  packages: Record<string, PackageStats | null>;
}

const MODULE_ID = "virtual:npm-stats";

/** Written once a day by build/fetch-npm-stats.ts (.github/workflows/npm-stats.yml). */
export const STATS_FILE = "build/npm-stats.json";

/**
 * Exposes `file` as `virtual:npm-stats`, so builds and the dev server never call npm. Without a file,
 * or for a package added after the last fetch, the stats are missing.
 */
export function npmStats(file: string | null): Plugin {
  return {
    name: "npm-stats",
    resolveId(id) {
      if (id === MODULE_ID) return `\0${MODULE_ID}`;
    },
    load(id) {
      if (id !== `\0${MODULE_ID}`) return;
      if (!file) return `export default ${JSON.stringify({ fetchedAt: null, packages: {} } satisfies NpmStats)}`;
      this.addWatchFile(file);
      return `export default ${readFileSync(file, "utf8")}`;
    },
  };
}

/**
 * Fetches npm registry data for the given packages, 6 at a time, each request retried twice;
 * a package that fails to fetch is `null` (or has `weeklyDownloads: null`).
 */
export async function fetchStats(packages: string[]): Promise<NpmStats> {
  const entries = await mapLimit(packages, 6, async (name) => [name, await fetchPackage(name)] as const);
  const fetched = entries.some(([, stats]) => stats !== null);
  return {
    fetchedAt: fetched ? Temporal.Now.instant().toString() : null,
    packages: Object.fromEntries(entries),
  };
}

async function fetchPackage(name: string): Promise<PackageStats | null> {
  try {
    const [registry, downloads] = await Promise.all([
      getJson(`https://registry.npmjs.org/${name.replace("/", "%2f")}`),
      getJson(`https://api.npmjs.org/downloads/point/last-week/${name}`).catch((error) => {
        console.warn(`[npm-stats] ${name} downloads: ${error}`);
        return null;
      }),
    ]);
    const latest: string = registry["dist-tags"].latest;
    return {
      latest,
      // Parsing validates and normalizes the registry's timestamps.
      released: Temporal.Instant.from(registry.time[latest]).toString(),
      weeklyDownloads: downloads?.downloads ?? null,
      github: githubRepository(registry.repository),
    };
  } catch (error) {
    console.warn(`[npm-stats] ${name}: ${error}`);
    return null;
  }
}

/**
 * `repository` may be a string ("github:owner/repo", "owner/repo") or `{ url }`
 * ("git+https://github.com/owner/repo.git", "git@github.com:owner/repo.git", ...).
 */
export function githubRepository(repository: unknown): PackageStats["github"] {
  const raw = typeof repository === "string" ? repository : (repository as { url?: string } | undefined)?.url;
  if (!raw) return null;
  const match =
    // Optional scheme and user, then exactly github.com: "notgithub.com" isn't GitHub.
    /^(?:[\w+]+:\/\/)?(?:[^@/]+@)?(?:www\.)?github\.com[/:]([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[/#?].*)?$/i.exec(raw) ??
    /^(?:github:)?([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:#.*)?$/i.exec(raw);
  if (!match) return null;
  const slug = `${match[1]}/${match[2]}`;
  return { slug, url: `https://github.com/${slug}` };
}

/** Runs `fn` over `items` with at most `limit` calls in flight; results keep the order of `items`. */
export async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]!);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

/** GETs JSON, retrying twice with backoff on network errors, timeouts, 429 and 5xx; other statuses (404) throw at once. */
export async function getJson(url: string, retryDelayMs = 1_000) {
  for (let attempt = 0; ; attempt++) {
    let error: unknown;
    let retryable = true;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
      if (response.ok) return await response.json();
      error = new Error(`${response.status} ${url}`);
      retryable = response.status === 429 || response.status >= 500;
    } catch (caught) {
      error = caught;
    }
    if (!retryable || attempt >= 2) throw error;
    await new Promise((resolve) => setTimeout(resolve, retryDelayMs * 2 ** attempt));
  }
}
