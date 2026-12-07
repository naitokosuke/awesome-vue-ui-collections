<script setup lang="ts">
import { computed, shallowRef, watchEffect } from "vue";
import type { PackageLicense } from "../../../build/licenses.ts";
import { licenseOf } from "../../libs/refs";
import { libraries } from "../../libs";
import { controls } from "../../shared/store";
import TopBar from "../../shared/ui/TopBar.vue";

/**
 * The licenses of what the site ships: the components copied into it from copy-paste libraries
 * (src/libs/<id>/ui/), credited to their upstream project, then every package it bundles, as
 * build/licenses.ts writes them to /licenses.json, each with its license text.
 */
// A copied library's license is pinned to a branch or commit, not to an installed version, so it
// is the one known without a version.
const copied = libraries.flatMap((lib) => {
  const license = licenseOf(lib.id, null);
  return license ? [{ lib, license }] : [];
});

/** The packages, once /licenses.json has loaded; `failed` when it couldn't be. */
const loaded = shallowRef<PackageLicense[] | "failed" | null>(null);
const packages = computed(() => (Array.isArray(loaded.value) ? loaded.value : null));
const failed = computed(() => loaded.value === "failed");

async function load(): Promise<PackageLicense[] | "failed"> {
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}licenses.json`);
    return response.ok ? ((await response.json()) as PackageLicense[]) : "failed";
  } catch {
    return "failed";
  }
}
watchEffect(async (onCleanup) => {
  let cancelled = false;
  onCleanup(() => (cancelled = true));
  const result = await load();
  if (!cancelled) loaded.value = result;
});

/** How many packages are under each license, most first. */
const counts = computed(() =>
  Object.entries(
    (packages.value ?? []).reduce<Record<string, number>>(
      (sum, pkg) => ({ ...sum, [pkg.license]: (sum[pkg.license] ?? 0) + 1 }),
      {},
    ),
  ).sort(([, a], [, b]) => b - a),
);
</script>

<template>
  <div class="shell" :class="{ 'is-dark': controls.isDark }">
    <TopBar />

    <main class="page avc-page">
      <h1>Licenses</h1>
      <p class="muted">
        What this site ships and the licenses it is used under: components copied in from copy-paste
        libraries, then every package bundled into its pages.
      </p>

      <section aria-labelledby="copied">
        <h2 id="copied">Copied components <span class="muted">{{ copied.length }}</span></h2>
        <p class="muted">Copied into this repository (<code>src/libs/&lt;id&gt;/ui/</code
          >) from their upstream projects.</p>
        <table>
          <thead>
            <tr>
              <th scope="col">library</th>
              <th scope="col">copyright</th>
              <th scope="col">license</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="{ lib, license } in copied" :key="lib.id">
              <th class="name" scope="row">{{ lib.name }}</th>
              <td>{{ license.copyright }}</td>
              <td>
                <a :href="license.url" rel="noopener noreferrer" target="_blank">{{ license.name }}</a>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section aria-labelledby="packages">
        <h2 id="packages">Packages <span v-if="packages" class="muted">{{ packages.length }}</span></h2>
        <p v-if="failed" class="muted" role="alert">The list of packages couldn't be loaded.</p>
        <p v-else-if="!packages" class="muted">Loading the packages…</p>
        <p v-else class="muted">
          Bundled into the site's pages:
          <template v-for="([license, count], index) in counts" :key="license">
            {{ index ? ", " : "" }}{{ license }} {{ count }}
          </template>
        </p>
        <ul v-if="packages" class="packages">
          <li v-for="pkg in packages" :key="`${pkg.name}@${pkg.version}`">
            <details>
              <summary>
                <span class="pkg">{{ pkg.name }}</span>
                <span class="muted">{{ pkg.version }}</span>
                <span class="license">{{ pkg.license }}</span>
              </summary>
              <a v-if="pkg.repository" :href="pkg.repository" rel="noopener noreferrer" target="_blank">{{
                pkg.repository
              }}</a>
              <pre v-if="pkg.text">{{ pkg.text }}</pre>
              <p v-else class="muted">No license file in the package. Its <code>license</code> field: {{ pkg.license }}</p>
            </details>
          </li>
        </ul>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* Uses the shell's --avc-* tokens (./tokens.css), like the libraries page. */

.page {
  max-inline-size: 64rem;
}

h1 {
  margin: 0 0 var(--avc-space-2);
  font-size: var(--avc-text-lg);
}

.muted {
  color: var(--avc-color-text-muted);
  font-weight: normal;
}

p {
  margin: 0 0 var(--avc-space-2);
  font-size: var(--avc-text-sm);
}

code {
  font-family: var(--avc-font-mono);
}

section {
  margin-block-start: var(--avc-space-6);
}

h2 {
  margin: 0 0 var(--avc-space-2);
  font-size: var(--avc-text-md);

  & .muted {
    font-size: var(--avc-text-sm);
  }
}

a {
  color: inherit;
  text-underline-offset: 2px;
}

table {
  inline-size: 100%;
  border-collapse: collapse;
  font-size: var(--avc-text-sm);
}

th,
td {
  padding: var(--avc-space-2);
  border-block-end: 1px solid var(--avc-color-border);
  text-align: start;
}

thead th {
  color: var(--avc-color-text-muted);
  font-weight: normal;
}

.name {
  font-weight: var(--avc-weight-semibold);
}

.packages {
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--avc-text-sm);

  & li {
    border-block-end: 1px solid var(--avc-color-border);
  }

  & summary {
    display: flex;
    gap: var(--avc-space-2);
    align-items: baseline;
    padding: var(--avc-space-2);
    cursor: pointer;

    &:focus-visible {
      outline: var(--avc-focus-ring);
      outline-offset: -2px;
    }
  }

  & details > :not(summary) {
    margin-inline: var(--avc-space-2);
  }

  & details > a {
    display: inline-block;
    margin-block-end: var(--avc-space-2);
  }
}

.pkg {
  font-family: var(--avc-font-mono);
}

.license {
  margin-inline-start: auto;
  color: var(--avc-color-text-muted);
}

pre {
  margin-block: 0 var(--avc-space-3);
  padding: var(--avc-space-3);
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  font-family: var(--avc-font-mono);
  font-size: 0.75rem;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
