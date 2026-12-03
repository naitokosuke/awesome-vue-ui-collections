<script setup lang="ts">
import { Checkbox } from "@vizejs/ui/checkbox";
import type { KitCheckboxEmits, KitCheckboxProps } from "../../../workspace/kit";

defineProps<KitCheckboxProps>();
const emit = defineEmits<KitCheckboxEmits>();
</script>

<!-- Vize's Checkbox is a native <input>, which can't hold the check mark: it's laid over it. -->
<template>
  <span class="box">
    <Checkbox
      class="hk-checkbox vz-kit-checkbox"
      :model-value
      :aria-label="ariaLabel"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <span v-if="modelValue" aria-hidden="true" class="mark">✓</span>
  </span>
</template>

<style scoped>
.box {
  display: inline-grid;
  place-items: center;
}

.box > * {
  grid-area: 1 / 1;
}

.mark {
  color: var(--hl-accent-fg);
  font-size: 11px;
  line-height: 1;
  pointer-events: none;
}
</style>

<style>
[data-lib="vize-ui"] .vz-kit-checkbox {
  appearance: none;
}
</style>
