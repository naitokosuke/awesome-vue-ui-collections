<script setup lang="ts">
import { Field } from "@hamur/ui-vue/field";
import { ref } from "vue";

const name = ref("");
const sent = ref("");
</script>

<template>
  <Field.Root>
    <Field.Control
      v-model:value="name"
      aria-label="Name"
      class="field"
      placeholder="Your name"
      @keydown.enter="sent = name"
    />
  </Field.Root>
  <p>{{ sent ? `Hello, ${sent}!` : "Type a name and press Enter" }}</p>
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
