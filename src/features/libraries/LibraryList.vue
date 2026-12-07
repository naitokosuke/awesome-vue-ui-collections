<script setup lang="ts">
import { groups, KIND_LABELS, npmFetchedAt } from "../../shared/board";
import LibraryLinks from "../../shared/ui/LibraryLinks.vue";
import LibraryLogo from "../../shared/ui/LibraryLogo.vue";
import { controls } from "../../shared/store";
import TopBar from "../../shared/ui/TopBar.vue";
import { useLibraryTravel } from "../../shared/useLibraryTravel";

/**
 * Every library on the compare page, one table per kind with its npm stats and links. It reads
 * only their metadata (board.ts): no library is loaded here.
 */
const base = import.meta.env.BASE_URL;
const total = groups.reduce((sum, group) => sum + group.columns.length, 0);

// Not from under the top bar: a row scrolled past it stays where it is.
useLibraryTravel(
  () =>
    [...document.querySelectorAll<HTMLElement>("tr[data-row]")].map((row) => ({
      id: row.dataset.row!,
      logo: row.querySelector<HTMLElement>(".row-logo"),
      name: row.querySelector<HTMLElement>(".name a"),
    })),
  (el) => el.getBoundingClientRect().top >= document.querySelector(".topbar")!.getBoundingClientRect().bottom,
);
</script>

<template>
  <div class="shell" :class="{ 'is-dark': controls.isDark }">
    <TopBar page="libraries" />

    <main class="page avc-page">
      <h1 class="avc-visually-hidden">Libraries</h1>
      <p class="muted">
        {{ total }} libraries ·
        {{ npmFetchedAt ? `npm data as of ${npmFetchedAt}` : "npm data unavailable" }}
      </p>

      <section v-for="group in groups" :key="group.kind">
        <h2>
          {{ KIND_LABELS[group.kind].name }}
          <span class="muted">{{ group.columns.length }}</span>
        </h2>
        <table>
          <thead>
            <tr>
              <th scope="col">library</th>
              <th scope="col">version</th>
              <th scope="col">released</th>
              <th class="weekly" scope="col">weekly</th>
              <th class="links-cell" scope="col">links</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="lib in group.columns" :key="lib.id" :data-row="lib.id">
              <th class="name" scope="row">
                <LibraryLogo class="row-logo" :lib />
                <a :href="`${base}?lib=${lib.id}`" :title="`Compare ${lib.name}`">{{ lib.name }}</a>
              </th>
              <td class="version">{{ lib.version ?? "—" }}</td>
              <td class="released">
                <span
                  v-if="lib.release"
                  :class="{ stale: lib.release.stale }"
                  :title="`latest release ${lib.release.date}${lib.release.stale ? ', over a year ago' : ''}`"
                >
                  {{ lib.release.ago }}
                </span>
                <template v-else>—</template>
              </td>
              <td class="weekly" title="npm downloads, last 7 days">{{ lib.downloads ?? "—" }}</td>
              <td class="links-cell"><LibraryLinks :lib /></td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  </div>
</template>

<style scoped>
/* Uses the shell's --avc-* tokens (./tokens.css), like the compare page. */

.page {
  max-inline-size: 64rem;
}

.muted {
  color: var(--avc-color-text-muted);
  font-weight: normal;
}

p {
  margin: 0;
  font-size: var(--avc-text-sm);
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

/* Fixed column widths, so every kind's table lines up with the others. */
table {
  inline-size: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: var(--avc-text-sm);
  font-variant-numeric: tabular-nums;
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

  /* The name takes what's left; the others are as wide as their longest value. */
  &:nth-child(2) {
    inline-size: 8rem;
  }

  &:nth-child(3) {
    inline-size: 9rem;
  }

  &:nth-child(4) {
    inline-size: 6rem;
  }

  &:nth-child(5) {
    inline-size: 8rem;
  }
}

.name {
  font-family: var(--avc-font-sans);
  font-size: var(--avc-text-md);
  font-weight: var(--avc-weight-semibold);
}

.name a {
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
    text-underline-offset: 2px;
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.row-logo {
  margin-inline-end: var(--avc-space-2);
}

.version,
.released {
  color: var(--avc-color-text-muted);
}

.stale {
  color: var(--avc-color-warning);
}

.weekly {
  text-align: end;
}

.links-cell {
  & .links {
    justify-content: flex-end;
  }
}

thead .links-cell {
  text-align: end;
}

/* Phones: each library on two lines, its name with its docs and GitHub links, then version ·
   release · downloads. */
@media (width < 40rem) {
  thead {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  /* Two lines that don't share columns: the name and its links, a break, then the numbers. */
  tbody tr {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: var(--avc-space-2);
    padding-block: var(--avc-space-2);
    border-block-end: 1px solid var(--avc-color-border);

    &::after {
      content: "";
      flex-basis: 100%;
      order: 1;
    }

    & > :is(.version, .released, .weekly) {
      order: 2;
    }
  }

  tbody th,
  tbody td {
    padding: 0;
    border: 0;
    white-space: nowrap;
  }

  /* A long name gives way to the links, cut short rather than pushing them off the screen. */
  .name {
    flex: 1 1 0;
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .released {
    &::before {
      content: "· ";
    }
  }

  .weekly {
    color: var(--avc-color-text-muted);

    &::before {
      content: "· ";
    }

    &::after {
      content: " / week";
    }
  }

  .links-cell {
    & :deep(.npm) {
      display: none;
    }
  }
}
</style>
