<script setup lang="ts">
import { DateField } from "@hamur/ui-vue/date-field";
import type { KitDateInputEmits, KitDateInputProps } from "../../kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();
</script>

<!-- DateField's values are `YYYY-MM-DD` strings already, null for none. -->
<template>
  <DateField.Root
    class="hk-control hk-field hm-kit-date"
    :value="modelValue || null"
    :aria-label="ariaLabel"
    @value-change="emit('update:modelValue', $event ?? '')"
  >
    <DateField.Input v-slot="{ segments }" class="hm-kit-date-input">
      <DateField.Segment
        v-for="segment in segments"
        :key="segment.index"
        :segment="segment"
        class="hm-kit-date-segment"
      />
    </DateField.Input>
  </DateField.Root>
</template>

<style>
[data-lib="hamur"] .hm-kit-date {
  display: flex;
  align-items: center;
}

[data-lib="hamur"] .hm-kit-date-input {
  display: flex;
  gap: 1px;
}

/* Each editable segment is an <input>. */
[data-lib="hamur"] .hm-kit-date-segment {
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: none;
  color: inherit;
  font: inherit;
  text-align: center;
  outline: none;

  &:focus {
    background: var(--hl-hover);
  }

  &::placeholder {
    color: var(--hl-muted);
  }
}
</style>
