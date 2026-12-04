<script setup lang="ts">
import { Input } from "@vizejs/ui/input";
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <Input v-model="name" aria-label="Name" class="field" placeholder="Your name" @keydown.enter="sent = name" />
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
</template>

<style scoped>
.field {
  box-sizing: border-box;
  min-inline-size: 14rem;
  min-block-size: auto;
  padding: var(--space) calc(var(--space) * 1.5);
  border: 1px solid color-mix(in oklab, CanvasText 25%, transparent);
  border-radius: var(--radius);
  background: Canvas;
  color: CanvasText;
  font: inherit;
}

.field:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}
</style>
