<!-- A listing under `/examples/`: a heading, then sections of link cards. -->
<script setup lang="ts">
import { watchEffect } from "vue";
import { RouterLink } from "vue-router";
import LibraryLogo from "../LibraryLogo.vue";
import type { Library } from "../libs/types";
import BackLink from "./BackLink.vue";

export interface IndexCard {
  to: string;
  name: string;
  description?: string;
  /** Shows the library's logo. */
  lib?: Library;
}

const props = defineProps<{
  title: string;
  lead: string;
  /** Up one level, with its label. */
  back?: { to: string; label: string };
  sections: { title?: string; cards: IndexCard[] }[];
}>();

watchEffect(() => {
  document.title = [props.title, props.back?.label, "awesome-vue-ui-collections"].filter(Boolean).join(" · ");
});
</script>

<template>
  <main class="index">
    <BackLink v-if="back" :to="back.to">{{ back.label }}</BackLink>
    <h1>{{ title }}</h1>
    <p class="muted">{{ lead }}</p>
    <section v-for="(section, i) in sections" :key="section.title ?? i">
      <h2 v-if="section.title">{{ section.title }}</h2>
      <ul class="grid">
        <li v-for="card in section.cards" :key="card.to">
          <RouterLink class="card" :to="card.to">
            <span class="name">
              <LibraryLogo v-if="card.lib" :lib="card.lib" />
              {{ card.name }}
            </span>
            <span v-if="card.description" class="muted">{{ card.description }}</span>
          </RouterLink>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.index {
  max-inline-size: 64rem;
  margin: 0 auto;
  padding: var(--avc-space-6);
}

h1 {
  margin: 0 0 var(--avc-space-2);
  font-size: 2rem;
}

h2 {
  margin: var(--avc-space-6) 0 var(--avc-space-3);
  font-size: var(--avc-text-lg);
}

.muted {
  margin: 0;
  color: var(--avc-color-text-muted);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: var(--avc-space-3);
  margin: var(--avc-space-6) 0 0;
  padding: 0;
  list-style: none;

  h2 + & {
    margin: 0;
  }
}

.card {
  display: flex;
  flex-direction: column;
  gap: var(--avc-space-1);
  block-size: 100%;
  padding: var(--avc-space-3);
  border: 1px solid var(--avc-color-border);
  border-radius: var(--avc-radius-md);
  background: var(--avc-color-surface);
  color: inherit;
  text-decoration: none;

  &:hover {
    border-color: var(--avc-color-border-control);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}

.name {
  display: flex;
  align-items: center;
  gap: var(--avc-space-2);
  font-weight: var(--avc-weight-semibold);
}
</style>
