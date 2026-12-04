<script setup lang="ts">
import { RouterLink } from "vue-router";
import IconArrowLeft from "~icons/lucide/arrow-left";

/** Up one level of `/examples/…`. */
defineProps<{ to: string }>();
</script>

<template>
  <RouterLink class="back" :to>
    <IconArrowLeft aria-hidden="true" />
    <slot />
  </RouterLink>
</template>

<style scoped>
.back {
  display: inline-flex;
  align-items: center;
  gap: var(--avc-space-1);
  min-block-size: var(--avc-target-min);
  color: var(--avc-color-text-muted);
  font-size: var(--avc-text-sm);
  text-decoration: none;

  &:hover {
    color: var(--avc-color-text);
  }

  &:focus-visible {
    outline: var(--avc-focus-ring);
    outline-offset: 2px;
  }
}
</style>
