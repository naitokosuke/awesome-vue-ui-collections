<!--
  One of the library's components as it's implemented: the file its ref links to, read on the page,
  with which version it is and why that one (the installed version, the code the result runs), and
  the copyright and license it is under, as the license asks of a copy.
-->
<script setup lang="ts">
import { computed, shallowRef, watch } from "vue";
import IconGithub from "~icons/lucide/github";
import CodeBlock from "./CodeBlock.vue";
import { loadImplementation } from "./implementation";
import type { License, ResolvedRef } from "../../libs/refs";
import type { Source } from "./sources";

const props = defineProps<{ component: ResolvedRef; license: License | null }>();

const file = shallowRef<Source | null>(null);
const failed = shallowRef(false);

watch(
  () => props.component.source!,
  async (source, _old, onCleanup) => {
    let cancelled = false;
    onCleanup(() => (cancelled = true));
    file.value = null;
    failed.value = false;
    try {
      const loaded = await loadImplementation(source, props.component.pin?.ref ?? null);
      if (!cancelled) file.value = loaded;
    } catch {
      if (!cancelled) failed.value = true;
    }
  },
  { immediate: true },
);

const pin = computed(() => props.component.pin);
const short = (ref: string) => (/^[0-9a-f]{40}$/.test(ref) ? ref.slice(0, 7) : ref);
</script>

<template>
  <section class="implementation" :aria-label="`${component.name} implementation`">
    <header class="pin">
      <p>
        <template v-if="pin?.kind === 'installed'">
          <strong>{{ short(pin.ref) }}</strong> · installed, the version the result runs
          <template v-if="pin.latest">
            (npm's latest is
            <a :href="pin.latest.source" rel="noopener noreferrer" target="_blank">{{ pin.latest.version }}</a>)
          </template>
        </template>
        <template v-else-if="pin?.kind === 'copy'">
          <strong>This site's copy</strong> · copied into the app, it's what the result runs
        </template>
        <template v-else-if="pin?.kind === 'commit'">
          <strong>{{ short(pin.ref) }}</strong> · the upstream commit this site's copy was taken from
        </template>
      </p>
      <a class="github" :href="component.source" rel="noopener noreferrer" target="_blank">
        <IconGithub aria-hidden="true" />GitHub
      </a>
    </header>
    <p v-if="license" class="license">
      {{ license.copyright }} ·
      <a :href="license.url" rel="noopener noreferrer" target="_blank">{{ license.name }} License</a>
    </p>
    <CodeBlock v-if="file" :source="file" scroll />
    <p v-else-if="failed" class="status" role="alert">
      Couldn't load it.
      <a :href="component.source" rel="noopener noreferrer" target="_blank">Read it on GitHub</a>
    </p>
    <p v-else class="status">Loading {{ component.name }}…</p>
  </section>
</template>

<style scoped>
.implementation {
  display: grid;
  gap: var(--avc-space-2);
  padding: var(--avc-space-3);
  border-block-start: 1px solid var(--avc-color-border);
}

.license {
  margin: 0;
  color: var(--avc-color-text-muted);
  font-size: 0.75rem;

  & a {
    color: var(--avc-color-text);
    text-underline-offset: 2px;
  }
}

.pin {
  display: flex;
  align-items: baseline;
  gap: var(--avc-space-3);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);

  & p {
    margin: 0;
  }

  & strong {
    color: var(--avc-color-text);
    font-family: var(--avc-font-mono);
    font-weight: var(--avc-weight-semibold);
  }

  & a {
    color: var(--avc-color-text);
    text-underline-offset: 2px;
  }
}

.github {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: var(--avc-space-1);
  margin-inline-start: auto;
}

.status {
  margin: 0;
  padding: var(--avc-space-4);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  text-align: center;

  & a {
    color: var(--avc-color-text);
    text-underline-offset: 2px;
  }
}
</style>
