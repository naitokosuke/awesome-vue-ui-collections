<script setup lang="ts">
import { Field } from "@ark-ui/vue/field";
import { ref } from "vue";

const notes = ref("");
</script>

<template>
  <Field.Root>
    <Field.Textarea v-model="notes" aria-label="Notes" class="field" placeholder="Notes" />
  </Field.Root>
  <p>{{ notes.length }} / 200</p>
</template>

<style scoped>
.field {
  box-sizing: border-box;
  min-inline-size: 14rem;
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
