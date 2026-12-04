<!-- A listing under `/examples/`, laid out like the libraries page: a summary line, then sections of link cards. -->
<script setup lang="ts">
import { RouterLink } from "vue-router";
import LibraryLogo from "../LibraryLogo.vue";
import type { Library } from "../libs/types";
import { travelName } from "./travel";

export interface IndexCard {
  to: string;
  name: string;
  /** The name's view-transition name (travel.ts), shared with the page the card leads to. */
  travel: string;
  /** Shows the library's logo, which travels too. */
  lib?: Library;
}

defineProps<{
  /** The page's heading, for assistive tech: the breadcrumb already shows it. */
  title: string;
  /** One line above the sections, e.g. "4 examples". */
  summary: string;
  sections: { title?: string; cards: IndexCard[] }[];
}>();
</script>

<template>
  <main class="index avc-page">
    <h1 class="avc-visually-hidden">{{ title }}</h1>
    <p class="muted">{{ summary }}</p>
    <section v-for="(section, i) in sections" :key="section.title ?? i">
      <h2 v-if="section.title">
        {{ section.title }}
        <span class="muted">{{ section.cards.length }}</span>
      </h2>
      <ul class="grid">
        <li v-for="card in section.cards" :key="card.to">
          <RouterLink class="card" :to="card.to">
            <LibraryLogo v-if="card.lib" :lib="card.lib" :data-travel="travelName.libLogo(card.lib.id)" />
            <span :data-travel="card.travel">{{ card.name }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
/* The libraries page's measures (LibraryList.vue), so the two listings line up. */
.index {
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

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: var(--avc-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* A library's name is set as on the libraries page: in a UI font, semibold. */
.card {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  box-sizing: border-box;
  block-size: 100%;
  padding: var(--avc-space-2) var(--avc-space-3);
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  color: inherit;
  font-family: var(--avc-font-sans);
  font-weight: var(--avc-weight-semibold);
  text-decoration: none;

  &:hover {
    border-color: var(--avc-color-border-control);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}
</style>
