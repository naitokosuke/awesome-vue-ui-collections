<script setup lang="ts">
import { DateField, formatIsoDate, parseIsoDate, type PlainDate } from "@vizejs/ui/date-field";
import type { KitDateInputEmits, KitDateInputProps } from "../../../workspace/kit";

defineProps<KitDateInputProps>();
const emit = defineEmits<KitDateInputEmits>();

// null while the segments are incomplete or cleared; the field keeps a partial entry on a null value.
const update = (date: PlainDate | null) => emit("update:modelValue", date ? formatIsoDate(date) : "");
</script>

<!-- A segmented date field: the group carries the name, each segment is a spinbutton. -->
<template>
  <DateField
    class="hk-control hk-field vz-kit-date"
    :model-value="parseIsoDate(modelValue)"
    :aria-label="ariaLabel"
    locale="en-CA"
    @update:model-value="update"
  />
</template>

<style>
[data-lib="vize-ui"] .vz-kit-date {
  display: flex;
  align-items: center;
  gap: 1px;

  & [data-vize-ui="date-field-segment"] {
    padding: 0 1px;
    border-radius: 2px;
    outline: none;
    font-variant-numeric: tabular-nums;

    &:focus {
      background: var(--hl-accent);
      color: var(--hl-accent-fg);
    }

    &[data-placeholder="true"]:not(:focus) {
      color: var(--hl-muted);
    }
  }

  & [data-vize-ui="date-field-literal"] {
    color: var(--hl-muted);
  }

  &:focus-within {
    outline: 2px solid var(--hl-focus);
    outline-offset: 1px;
  }
}
</style>
